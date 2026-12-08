# davidops — AWS infrastructure architecture

Companion to [`aws-infrastructure-architecture.drawio`](./aws-infrastructure-architecture.drawio).

Every element in the diagram traces to a resource block in `infra/*.tf` or a
line in `report.md`. Nothing was added for visual completeness, and nothing
was inferred from what a static site "usually" has. Where the two sources
disagree, the Terraform files win and the disagreement is flagged in §7.

**Source of truth for this document:** `infra/acm.tf`, `infra/cloudfront.tf`,
`infra/s3.tf`, `infra/iam.tf`, `infra/outputs.tf`, `infra/variables.tf`,
`infra/versions.tf`, `infra/terraform.tfvars`,
`infra/functions/directory-index.js`, `scripts/deploy.sh`, `report.md`.

No account ID, distribution ID or certificate ARN appears in the diagram or in
this document. Read the real values locally with
`terraform -chdir=infra output`.

---

## 1. Shape of the system

A static site. There is no compute layer, no network layer and no data layer —
the whole runtime is a private S3 bucket that only CloudFront can read.

```
Visitor
  │  1. DNS lookup
  ▼
Namecheap DNS                    ← EXTERNAL to AWS, changed by hand
  │  2. ALIAS @ / CNAME www → distribution.cloudfront.net
  ▼
┌─ AWS Account ─────────────────────────────────────────────┐
│                                                            │
│  us-east-1 ── ACM certificate (apex + www) ──┐             │
│                                              ▼             │
│                                        CloudFront          │
│                                              │ 3. viewer-request
│                                              ▼             │
│                            CloudFront Function             │
│                            davidops-directory-index        │
│                                              │ 4. rewritten URI, cache lookup
│                                              ▼             │
│                            Origin Access Control (SigV4)   │
│                                              │ 5. signed origin request
│                                              ▼             │
│  eu-west-2 ── S3 private origin bucket                     │
│                                                            │
│  IAM OIDC provider → IAM role davidops-deploy  (idle)      │
└────────────────────────────────────────────────────────────┘
```

---

## 2. Regions

Two regions are in play, for different reasons.

| Region | What lives there | Why |
|---|---|---|
| **us-east-1** | ACM certificate only | CloudFront accepts viewer certificates from no other region. `infra/acm.tf` pins this with `provider = aws.us_east_1`, an alias declared in `infra/versions.tf` purely so ACM lands there. |
| **eu-west-2** | S3 origin bucket | `var.region`, default and `terraform.tfvars` both set `eu-west-2`. Nothing else in the stack is regional. |
| *(global)* | CloudFront distribution, CloudFront Function, OAC, IAM role, IAM OIDC provider | Global services — no region to choose. |

The origin bucket's region matters only for first-byte latency on a cache
miss; every visitor hit lands on a CloudFront edge, and `PriceClass_200` is
chosen specifically so the African edges stay in the set.

---

## 3. Namecheap DNS — the manual dependency

**DNS is not in AWS.** There is no Route 53 hosted zone; `report.md` §2 records
`aws route53 list-hosted-zones` returning zero. Nothing in `infra/*.tf`
declares a `aws_route53_zone` or `aws_route53_record` — `infra/acm.tf` says so
explicitly in a comment, because the absence is deliberate rather than an
oversight.

Four records live at Namecheap, and all four were added by hand:

| Type | Host | Points at | Purpose |
|---|---|---|---|
| ALIAS | `@` | distribution domain | Apex → CloudFront |
| CNAME | `www` | distribution domain | www → CloudFront |
| CNAME | ACM-issued token | `…acm-validations.aws` | Certificate validation |
| CNAME | ACM-issued token (`.www`) | `…acm-validations.aws` | Certificate validation |

The exact validation host/value pairs are in `report.md` §4 and are also
produced by `terraform -chdir=infra output acm_validation_records`, which
strips the domain suffix so the value can be pasted straight into Namecheap's
relative-host field.

Three consequences worth holding onto:

- **Terraform cannot do this step.** It has no Namecheap credentials, and
  wiring a Namecheap provider is out of scope. `aws_acm_certificate_validation`
  in `infra/acm.tf` exists to *verify* the manual step landed — it blocks up to
  20 minutes waiting for ACM to report `Issued`, and fails rather than guessing.
- **The two validation CNAMEs must stay.** ACM re-checks them to auto-renew
  ahead of the certificate's expiry. Deleting them as clutter breaks renewal
  silently.
- **Namecheap ALIAS at the apex is the reason no Route 53 is needed.** A plain
  CNAME is illegal at a zone apex; Namecheap's ALIAS type is what makes the
  apex point at a CloudFront hostname without paying for a hosted zone.

---

## 4. CloudFront

`infra/cloudfront.tf`, `aws_cloudfront_distribution.site`.

- **Aliases:** apex + `www`, both on the same distribution. Nothing redirects
  one to the other — the CloudFront Function does no host rewriting — so both
  hostnames serve the site directly. `report.md` §7 records both returning 200.
- **TLS:** `sni-only`, minimum `TLSv1.2_2021`, certificate taken from
  `aws_acm_certificate_validation.site.certificate_arn` rather than the
  certificate resource directly. That reference is what forces the dependency
  order: CloudFront cannot be built until validation has actually completed.
- **Viewer protocol:** `redirect-to-https`.
- **Root object:** `index.html`.
- **Cache policy:** AWS-managed `Managed-CachingOptimized`, looked up by name
  through a data source rather than hardcoded by ID.
- **Response headers policy:** AWS-managed `Managed-SecurityHeadersPolicy`.
  This is what replaced the security headers the deleted Nginx config used to
  set by hand.
- **Price class:** `PriceClass_200`. Deliberately not `PriceClass_100`, which
  drops the African edge locations.
- **Custom error responses:** `403 → /404.html` (code 404) and
  `404 → /404.html` (code 404), both with `error_caching_min_ttl = 10`.

The 403 mapping is not cosmetic. The bucket policy grants only `s3:GetObject`,
so S3 cannot distinguish "missing" from "forbidden" for a caller that may not
list — a missing page arrives at CloudFront as a 403. Without the mapping,
visitors would see an S3 XML error document instead of the site's 404 page.

CloudFront also rejects a `response_code` supplied without a
`response_page_path`; the two are set together or not at all. That constraint
is why `404.html` exists at the repo root.

### CloudFront Function — `davidops-directory-index`

`infra/cloudfront.tf` (`aws_cloudfront_function.directory_index`) plus
`infra/functions/directory-index.js`. Runtime `cloudfront-js-2.0`, associated
on **viewer-request**, `publish = true`.

```js
if (uri.endsWith('/'))        request.uri = uri + 'index.html';
else if (!uri.includes('.'))  request.uri = uri + '/index.html';
```

This exists because a **private OAC origin has no default-index behaviour**.
`default_root_object` covers only the distribution root, so `/blog/` would
reach S3 as the literal key `blog/`, which does not exist, and 403. An S3
*website* endpoint would resolve directory indexes natively — but that endpoint
is HTTP-only and public by definition, which is exactly what OAC exists to
avoid. The function is the trade: keep the bucket private, re-implement the one
behaviour that was lost.

It is the direct replacement for what `try_files $uri $uri/ $uri.html` did
under the deleted Nginx config.

---

## 5. S3 origin bucket

`infra/s3.tf`. Bucket name is `var.domain_name`, so bucket and domain share a
string — cosmetic only; nothing depends on the match, since the bucket is never
addressed by hostname.

| Setting | Value | Resource |
|---|---|---|
| Public access | All four blocks on | `aws_s3_bucket_public_access_block.site` |
| Encryption | SSE-S3 (`AES256`) | `aws_s3_bucket_server_side_encryption_configuration.site` |
| Versioning | Enabled | `aws_s3_bucket_versioning.site` |
| Lifecycle | Noncurrent versions expire after 30 days; incomplete multipart uploads aborted after 7 | `aws_s3_bucket_lifecycle_configuration.site` |
| Policy | `s3:GetObject` to the `cloudfront.amazonaws.com` service principal, conditioned on `AWS:SourceArn` = this distribution | `aws_s3_bucket_policy.site` |

This is a **REST origin, not a website-hosting bucket** — stated explicitly in
the file's own comments.

Two details that only bite later:

- The `AWS:SourceArn` condition is what stops any other CloudFront
  distribution, in any account, from using this bucket as an origin. Without
  it the service-principal grant would be effectively open to all of CloudFront.
- `aws_s3_bucket_policy.site` carries an explicit `depends_on` the public
  access block. Attach the policy first and the write can be rejected by a
  block that lands a moment later.

Versioning plus the 30-day expiry is insurance against a bad
`aws s3 sync --delete` — every overwritten object stays recoverable for a
month, then ages out so old builds don't accumulate against the always-free
5 GB.

### Origin Access Control

`aws_cloudfront_origin_access_control.site` — `origin_access_control_origin_type = "s3"`,
`signing_behavior = "always"`, `signing_protocol = "sigv4"`. OAC, not the legacy
Origin Access Identity. CloudFront signs each origin request; the bucket policy
above is what trusts those signatures.

---

## 6. Certificate

`infra/acm.tf`.

- `aws_acm_certificate.site` — `provider = aws.us_east_1`, `domain_name` =
  apex, `subject_alternative_names` = `www.<apex>`, `validation_method = "DNS"`,
  `create_before_destroy = true`.
- `aws_acm_certificate_validation.site` — asserts the expected validation
  FQDNs, 20-minute create timeout.

There is deliberately **no `aws_route53_record`** here. On a normal Route 53
setup Terraform writes the validation records itself; here it cannot, so the
validation resource is what converts "the records were added" from a claim into
a verified fact before CloudFront is allowed to reference the certificate.

Practical consequence: routine `terraform apply` runs are fine because the
certificate is already issued and this resource is a no-op. But if the
certificate is ever **recreated** — a domain change, a tainted resource, a
destroyed-and-rebuilt stack — `aws_acm_certificate_validation` will block for
20 minutes and then fail, because nobody has added the new CNAMEs at Namecheap.
This is the one part of the stack that can never be fully automated as long as
DNS stays at Namecheap.

---

## 7. IAM and CI/CD — current state vs. intended state

### What exists in AWS

`infra/iam.tf` provisions both halves of a GitHub Actions OIDC setup:

- `aws_iam_openid_connect_provider.github` — `token.actions.githubusercontent.com`,
  `client_id_list = ["sts.amazonaws.com"]`.
- `aws_iam_role.deploy` (`davidops-deploy`) — trusts that provider for
  `sts:AssumeRoleWithWebIdentity`, with two conditions: `aud` equals
  `sts.amazonaws.com`, and `sub` is `StringLike` `repo:${var.github_repo}:*`.
- Inline policy `deploy-site` — `s3:PutObject`, `s3:DeleteObject`,
  `s3:GetObject` on `bucket/*`; `s3:ListBucket` on the bucket (`aws s3 sync`
  diffs against the destination, so it must list);
  `cloudfront:CreateInvalidation` **and** `cloudfront:GetInvalidation` on this
  distribution's ARN only.

No long-lived access keys exist anywhere in the stack.

### What actually runs today

**Deploys happen locally.** `npm run deploy` → `scripts/deploy.sh`:

1. `npm run build:all` (skippable with `SKIP_BUILD=1`).
2. Three `aws s3 sync --delete` passes that *partition* the site — every file
   belongs to exactly one pass, because each runs with `--delete` and two
   overlapping passes would delete each other's files:
   - versioned assets → `max-age=31536000, immutable` (safe: the HTML requests
     these with a `?v=` content hash, so a changed file is a changed URL)
   - `files/` + `images/` → `max-age=86400` (no `?v=` stamp, stable names — a
     year of immutable caching would strand anyone holding an old CV long after
     an invalidation cleared the edge)
   - HTML → `max-age=0, must-revalidate`, forced `text/html; charset=utf-8`
3. `aws cloudfront create-invalidation --paths "/*"`, then waits for completion.

Bucket and distribution resolve from `terraform -chdir=infra output` locally;
the script reads `DEPLOY_BUCKET` / `DEPLOY_DISTRIBUTION_ID` from the
environment first so CI, which has no state file, never invokes Terraform.

**The GitHub Actions path is provisioned but inert**, which is why the diagram
greys it out. One blocker remains:

- **`.github/` is gitignored** (`.gitignore` line 13). No workflow is tracked
  in the repo, so nothing can run on GitHub. `report.md` §8 item 1 records this.

A second blocker — an OIDC subject that could never match this repository — was
found while producing this document and has since been fixed and applied. See
discrepancy 1 below.

### Discrepancies found

| # | Finding | Detail |
|---|---|---|
| 1 | **`github_repo` did not match the real remote — fixed 22 Aug 2026** | `infra/variables.tf` and `infra/terraform.tfvars` both set `github_repo = "davidprosperisinguzo/davidops"`, while `git remote -v` reports `git@github.com:davidprosperisinguzo/dev.davidops.git`. The trust policy scoped to `repo:davidprosperisinguzo/davidops:*`, which no token from this repository could ever satisfy — even with `.github/` tracked, `AssumeRoleWithWebIdentity` would have failed. Both files now read `davidprosperisinguzo/dev.davidops`, and `terraform apply` updated the live trust policy in place (`0 to add, 1 to change, 0 to destroy`). Verified with `aws iam get-role --role-name davidops-deploy`. |
| 2 | **Remote state is scaffolded but off** | The `backend "s3"` block in `infra/versions.tf` is commented out, so state is local (`infra/terraform.tfstate`). The commented block still names `dynamodb_table`, superseded by S3-native locking (`use_lockfile = true`) on Terraform 1.10+. Nothing is provisioned for it, so no state bucket or lock table appears in the diagram. `report.md` §8 item 4 covers the risk. |
| 3 | **Nothing else diverges** | Regions, resource set, policies, error mappings, price class, function name and IAM scope in `infra/*.tf` all match what `report.md` §2 describes. The `plan` run behind discrepancy 1 refreshed every resource and reported no other drift. |

---

## 8. Deliberately absent

Not drawn, not searched for, and not "possibly unconfirmed" — these do not
exist in this account for this project:

VPC · subnets · EC2 · ECS · EKS · Lambda · ALB/NLB · NAT Gateway · WAF ·
Cognito · RDS/Aurora/DynamoDB · ElastiCache · SQS/SNS/EventBridge ·
Route 53 hosted zone.

An earlier **EC2 + Nginx + Certbot + Route 53** plan was scaffolded in
Terraform (`compute.tf`, `network.tf`, `security.tf`, `dns.tf`,
`user-data.sh`) and deleted before any `terraform apply` ran. `report.md` §3
sets out the evidence that it was never applied: no state file existed
anywhere, the remote backend was commented out, and a global audit found zero
matching Route 53 zones, S3 buckets, IAM roles, OIDC providers, ACM
certificates and CloudFront distributions. The teardown was code-level only —
there was nothing running or billing to destroy.

If a stale comment or dead reference to that plan turns up in the repo, it is
historical. It is not current infrastructure.

---

## 9. Unknown / not confirmed

Stated rather than guessed:

- ~~**Live drift.**~~ **Resolved.** A `terraform -chdir=infra plan` run on
  22 Aug 2026 (while fixing discrepancy 1) refreshed every resource in the
  stack and reported no drift beyond the intended IAM trust-policy change.
  Live AWS matches `infra/*.tf`. Re-run `terraform -chdir=infra plan` to
  re-confirm at any later point.
- **Whether the two ACM validation CNAMEs are still present at Namecheap.**
  Not verifiable from the repo. They must be, for auto-renewal ahead of the
  certificate's expiry.
- **Exact TTLs applied by `Managed-CachingOptimized`.** Resolved by data
  source at apply time and owned by AWS; not pinned in the repo. The
  `Cache-Control` headers the site actually serves are set by
  `scripts/deploy.sh`, and those are in §7 above.
- **The AWS account's wider contents.** The "deliberately absent" list above is
  scoped to this project as defined by `infra/*.tf` plus the audit recorded in
  `report.md` §3. `report.md` also flags, plainly, that a per-region EC2 sweep
  was started and stopped before completion — the no-orphans conclusion rests
  on the absent state file plus the zero-result global audit, not on an
  exhaustive regional scan.
- **`report.md` §8 items 2, 3, 5, 6 and 7** are open content and process
  questions, not infrastructure, and are out of scope for this diagram.

---

## 10. Where to look when something breaks

| Symptom | Most likely cause | First check |
|---|---|---|
| Whole site unreachable, `NXDOMAIN` | Namecheap ALIAS/CNAME missing or edited | `dig <domain>` — a bare hostname, not a URL |
| Certificate warning in the browser | Certificate not `Issued`, or an alias missing from the distribution | ACM console in **us-east-1**; `terraform -chdir=infra output certificate_arn` |
| `/blog/` returns 403 | CloudFront Function detached or unpublished | Distribution's default behaviour → function association |
| Any missing path returns S3 XML, not the 404 page | `custom_error_response` blocks missing | `infra/cloudfront.tf` |
| Deploy succeeds, site unchanged | Invalidation skipped, or a browser holding an `immutable` copy | `scripts/deploy.sh` output; hard-reload to separate edge cache from browser cache |
| A CI deploy cannot authenticate | `.github/` gitignored, so no workflow is tracked; or the trust policy `sub` drifted from the repo name | `.gitignore` line 13; `aws iam get-role --role-name davidops-deploy` |

`ARCHITECTURE.md` at the repo root carries the fuller triage runbook. This
document is the diagram's companion, not a replacement for it.
