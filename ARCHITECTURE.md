# Architecture — davidprosperisinguzo.online

End-to-end reference for the running infrastructure, written for the moment
something breaks. **Start at §1 when the site is down.** The rest is
background.

Account-specific identifiers are written as `<ACCOUNT_ID>` rather than the real
value. Resolve them at runtime:

```bash
aws sts get-caller-identity --query Account --output text
terraform -chdir=infra output          # every ARN and ID this stack created
```

**Manual boundary:** DNS lives at Namecheap. Terraform has no credentials there
and never will unless a provider is configured. Everything else is Terraform's.

---

## 1. Triage — symptom to cause

| Symptom | Most likely cause | Check | Fix |
|---|---|---|---|
| **Whole site 403, `server: AmazonS3`, XML body** | Bucket is empty, or bucket policy lost | `aws s3 ls s3://davidprosperisinguzo.online/` | `npm run deploy`; if objects exist, `terraform -chdir=infra apply` to restore the policy |
| **Whole site 403, no `server: AmazonS3`** | OAC/bucket-policy mismatch — CloudFront isn't trusted | `aws s3api get-bucket-policy --bucket davidprosperisinguzo.online` | Confirm `AWS:SourceArn` matches the current distribution ARN, then `terraform apply` |
| **`/blog/` 403 but `/` works** | CloudFront Function detached or broken | §4 | `terraform -chdir=infra apply` |
| **Cert warning in browser** | Alias missing from distribution, or DNS points elsewhere | `curl -sI https://davidprosperisinguzo.online` | §3 and §4 |
| **`www` fails, apex works (or vice versa)** | One Namecheap record missing or wrong | `dig +short www.davidprosperisinguzo.online` | Re-add per §3 |
| **NXDOMAIN on both** | Namecheap records deleted, or domain lapsed | `dig +short davidprosperisinguzo.online NS` | Expect `dns1/dns2.registrar-servers.com` |
| **Old content after a deploy** | Browser cache, not edge | Hard-reload / private window | If it persists, see the cache trap in §5 |
| **Deploy uploads but nothing changes** | Invalidation never ran | Tail of `npm run deploy` | `aws cloudfront create-invalidation --distribution-id "$DIST" --paths '/*'` |
| **CI fails at `configure-aws-credentials`** | Trust policy `sub` does not match the repo | `aws iam get-role --role-name davidops-deploy` | Must read `repo:davidprosperisinguzo/dev.davidops:*` — set via `github_repo`, then `terraform apply` |
| **Cert expired (after Mar 2027)** | Validation CNAMEs were deleted | §6 | The `_`-prefixed records must still resolve |

**First command when something is wrong:**

```bash
curl -sS -o /dev/null -D - https://davidprosperisinguzo.online/ | head -20
```

Read the headers to find which layer answered:

- `server: AmazonS3` → you reached S3 and **S3 refused**. Content or policy problem.
- `via: … .cloudfront.net` present → you reached CloudFront. Good.
- **No `via:` header at all** → you never reached CloudFront. **It's DNS.**
- `x-cache: Hit/Miss/Error from cloudfront` → whether the edge served it.

---

## 2. The request path

```mermaid
flowchart TD
    A[Browser] -->|1 DNS| B[Namecheap<br/>ALIAS @ · CNAME www]
    B -->|CloudFront domain| C[CloudFront distribution]
    C -->|2 TLS| D[ACM certificate<br/>us-east-1]
    C -->|3 viewer-request| E[CloudFront Function<br/>davidops-directory-index]
    E -->|/blog/ → /blog/index.html| F{Edge cache}
    F -->|Hit| A
    F -->|Miss · 4 SigV4 via OAC| G[(S3 bucket<br/>eu-west-2 · private)]
    G -->|200| F
    G -->|403 missing key| H[Custom error<br/>/404.html returned as 404]
```

What each hop means when it fails:

1. **DNS (Namecheap).** The apex uses an ALIAS record — Namecheap supports
   these at the root, which is the whole reason no Route 53 hosted zone
   exists. Failure looks like NXDOMAIN, or landing on someone else's server.
2. **TLS (ACM, us-east-1).** CloudFront accepts certificates *only* from
   us-east-1, regardless of where anything else lives. A cert problem always
   shows as a browser warning, never a 5xx.
3. **CloudFront Function.** Runs on every viewer request, before the cache is
   consulted. A bug here breaks every page at once, not one page.
4. **Origin fetch via OAC.** CloudFront signs with SigV4; the bucket policy
   trusts that signature and nothing else. The bucket has no public access and
   no website endpoint.

---

## 3. DNS — Namecheap (the manual layer)

Terraform does **not** manage these. Domain List → Manage → Advanced DNS.

| Type | Host | Value | Purpose |
|---|---|---|---|
| ALIAS | `@` | *CloudFront domain* | Apex → CloudFront |
| CNAME | `www` | *CloudFront domain* | www → CloudFront |
| CNAME | `_<hash>` | `_<hash>.<id>.acm-validations.aws` | ACM validation (apex) |
| CNAME | `_<hash>.www` | `_<hash>.<id>.acm-validations.aws` | ACM validation (www) |

Get the CloudFront domain and the exact validation records with:

```bash
terraform -chdir=infra output cloudfront_domain
terraform -chdir=infra output acm_validation_records
```

> ⚠️ **Never delete the two `_`-prefixed records.** They look like clutter long
> after issuance. ACM re-checks them to auto-renew the certificate — delete
> them and renewal silently fails, then the site breaks with a TLS error at
> expiry, with no warning in between.

**Diagnose:**

```bash
dig +short davidprosperisinguzo.online          # → CloudFront edge IPs
dig +short www.davidprosperisinguzo.online      # → same shape
dig +short davidprosperisinguzo.online NS       # → dns1/dns2.registrar-servers.com
```

Two `dig` gotchas that will waste your time:

- **`dig` takes a hostname, not a URL.** `dig https://example.com/` returns
  NXDOMAIN because it queries that literal string as a name.
- **`NOERROR` with `ANSWER: 0` is not a failure.** It means the domain exists
  but has no record *of that type*. Different from NXDOMAIN, which means the
  name doesn't exist at all.

Watch for Namecheap's default parking records reappearing (a `www` CNAME to
`parkingpage.namecheap.com`, a URL Redirect on `@`) and colliding.

---

## 4. CloudFront

Defined in `infra/cloudfront.tf`.

- **Aliases:** apex + `www`. An alias missing here causes a certificate-name
  mismatch even when DNS is perfect — a confusing failure, because DNS looks
  right.
- **Price class `PriceClass_200`** — deliberately not `_100`, which excludes
  the African edge locations. Lagos has one.
- **Cache policy:** AWS-managed `CachingOptimized`.
- **Response headers:** AWS-managed `SecurityHeadersPolicy` — supplies HSTS and
  `nosniff`. This replaced hand-written Nginx headers.
- **Custom errors:** `403 → 404` and `404 → 404`, both serving `/404.html`.

The 403 mapping is load-bearing. With a `GetObject`-only bucket policy, S3
cannot say "not found" to a caller that isn't allowed to list — so a missing
page arrives as 403. Without the mapping, visitors get an S3 XML error page.

### The CloudFront Function

`infra/functions/directory-index.js`, runtime `cloudfront-js-2.0`, event
`viewer-request`. Rewrites `/blog/` → `/blog/index.html`, and extensionless
paths → `/<path>/index.html`.

**This is the replacement for Nginx `try_files`.** `default_root_object` only
covers the distribution root, so without this function every directory URL
403s. If `/` works and `/blog/` doesn't, look here first.

```bash
aws cloudfront get-function --name davidops-directory-index --stage LIVE /dev/stdout
```

It runs on every request including cache hits, so a syntax error takes the
whole site down rather than degrading one page.

---

## 5. S3 origin (eu-west-2)

Defined in `infra/s3.tf`. **Private.** All four public-access blocks on,
SSE-S3, versioned with non-current versions expiring after 30 days.

This is **not** an S3 website-hosting bucket — it's a REST origin. The website
endpoint is HTTP-only and public by design, which is exactly what OAC avoids.
Two consequences: no directory-index behaviour (hence §4's function), and no
public URL — the only way in is through CloudFront.

**Access:** one bucket policy statement grants `s3:GetObject` to the
`cloudfront.amazonaws.com` service principal, conditioned on `AWS:SourceArn`
matching this distribution. No other distribution, in any account, can use this
bucket as an origin.

> If the distribution is ever destroyed and recreated its ARN changes, the
> policy condition stops matching, and **every request 403s** until
> `terraform apply` rewrites the policy.

### Cache tiers — and the trap

| Path | `Cache-Control` | Why |
|---|---|---|
| `*.html` | `max-age=0, must-revalidate` | Must revalidate or deploys aren't visible |
| `assets/*` | `max-age=31536000, immutable` | Requested with `?v=<hash>` — a change is a new URL |
| `files/*`, `images/*` | `max-age=86400` | **No `?v=` stamp, stable filenames** |

**The trap: an invalidation clears the edge, never a browser.** If `files/` and
`images/` were pinned for a year, replacing the CV would leave anyone who had
already downloaded it holding the stale copy for up to a year — and nothing you
do in AWS could fix it. Hence the 1-day TTL there.

If you need an instant swap of a PDF or image, **change the filename**. That's
the only reliable cache-bust for an unversioned asset.

---

## 6. Certificate

us-east-1 (mandatory for CloudFront). Covers apex + `www`. Auto-renews via the
DNS validation records in §3.

Renewal is silent when it works **and silent when it fails** — you find out at
expiry. Worth checking once a year:

```bash
aws acm describe-certificate --region us-east-1 \
  --certificate-arn "$(terraform -chdir=infra output -raw certificate_arn)" \
  --query 'Certificate.{Status:Status,NotAfter:NotAfter,Renewal:RenewalSummary}'
```

---

## 7. Terraform state — the fragile part

State is a **local file** at `infra/terraform.tfstate`, and it is
**gitignored**. There is no remote backend; the S3 + DynamoDB block in
`infra/versions.tf` is scaffolded but commented out.

Consequences:

- Lose the file and Terraform loses its map of what exists. The resources keep
  running — Terraform just can't see them.
- No CI workflow can `plan`; it would see empty state and propose recreating
  everything.
- No locking, so two concurrent applies can corrupt state.

**If state is lost, or a resource is missing from it, do not re-apply.** That
tries to create duplicates and fails on conflicting CNAMEs. Import instead:

```bash
terraform -chdir=infra state list                    # what does state know about?
terraform -chdir=infra import aws_cloudfront_distribution.site <DISTRIBUTION_ID>
terraform -chdir=infra plan                          # expect "0 to change"
```

`0 to change` after an import means state and reality agree. This exact
recovery was needed once already, when an apply was interrupted after the
distribution had been created in AWS but before state was written.

Back it up before anything risky:

```bash
cp infra/terraform.tfstate ~/davidops-tfstate-$(date +%F).json
```

Bootstrapping the remote backend is the highest-value hardening left.

---

## 8. Deploy path

`npm run deploy` → `scripts/deploy.sh`:

1. `npm run build:all` — regenerates blog listings, re-stamps `?v=` hashes.
   Skip with `SKIP_BUILD=1`.
2. Three `aws s3 sync --delete` passes that **partition** the site — every file
   belongs to exactly one pass. This matters: each runs with `--delete`, so if
   two passes could claim the same file, the second would delete it.
3. `create-invalidation --paths "/*"`, then waits for completion.

Targets come from Terraform outputs locally, or `DEPLOY_BUCKET` /
`DEPLOY_DISTRIBUTION_ID` environment variables in CI.

### CI — the `davidops-deploy` role

OIDC, no long-lived keys. Permissions are deliberately narrow: s3 read/write on
this bucket, `ListBucket`, and `CreateInvalidation` on this distribution. It
**cannot** run Terraform, and that is intentional — a workflow that can rewrite
your infrastructure is a much larger blast radius than one that can update a
static site.

> ### Remaining blocker — no workflow is tracked
>
> **`.github/` is in `.gitignore`** (line 13), so no workflow file is tracked
> and none can run at all until that line is removed.
>
> The trust policy itself is now correct. It was previously scoped to
> `repo:davidprosperisinguzo/davidops:*` while the actual remote is
> `davidprosperisinguzo/`**`dev.davidops`** — the OIDC `sub` claim could never
> match, so `configure-aws-credentials` would have failed. Fixed and applied
> 22 Aug 2026 via `github_repo` in `infra/variables.tf` and
> `infra/terraform.tfvars`.

---

## 9. What is deliberately *not* here

So nobody goes looking for it:

- **No Route 53.** Zero hosted zones. DNS is Namecheap's, $0/month.
- **No EC2, Nginx, Certbot, security group, or VPC.** An earlier plan used
  them; it was scaffolded but never applied, and was removed. See `report.md`.
- **No ALB.** Nothing to attach a certificate to except CloudFront.
- **No remote Terraform state.** See §7.
- **No server-side anything.** Fully static — there is no runtime to log into,
  no process to restart, and no logs to tail. If the site is broken it is DNS,
  CloudFront config, the function, or missing objects. Nothing else.

---

## 10. Command reference

```bash
# Which layer answered?
curl -sS -o /dev/null -D - https://davidprosperisinguzo.online/ | head -20

# DNS
dig +short davidprosperisinguzo.online
dig +short www.davidprosperisinguzo.online

# Everything this stack created — ARNs, IDs, DNS values
terraform -chdir=infra output

# What's actually in the bucket
aws s3 ls s3://davidprosperisinguzo.online/ --recursive --human-readable

# Distribution state: "Deployed" vs "InProgress"
aws cloudfront get-distribution \
  --id "$(terraform -chdir=infra output -raw cloudfront_distribution_id)" \
  --query 'Distribution.Status'

# Drift: does reality still match the code?
terraform -chdir=infra plan

# Redeploy (build + sync + invalidate)
npm run deploy

# Manual invalidation
aws cloudfront create-invalidation \
  --distribution-id "$(terraform -chdir=infra output -raw cloudfront_distribution_id)" \
  --paths '/*'
```

### Named resources

Names are stable; account-specific ARNs come from `terraform output`.

| | |
|---|---|
| Bucket | `davidprosperisinguzo.online` (eu-west-2) |
| Distribution | `terraform output cloudfront_distribution_id` |
| Certificate | `terraform output certificate_arn` (us-east-1) |
| OAC | `davidops-site-oac` |
| Function | `davidops-directory-index` |
| Deploy role | `davidops-deploy` |
