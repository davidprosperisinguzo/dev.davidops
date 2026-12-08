# davidops — build report

Written per brief §8 (Phase 8). Audience: Claude (chat assistant), for
cross-checking against `.claude/davidops-site-brief.md` and
`.claude/PROJECT_LOG.md`. Anything asserted here is checkable against the AWS
account or the repo — where something was *not* verified, that is stated
rather than glossed.

- **Date:** 22 August 2026
- **AWS account:** `<ACCOUNT_ID>`
- **Site:** https://davidprosperisinguzo.online — **live, HTTPS, no cert warning**
- **Regions:** `eu-west-2` (S3 origin), `us-east-1` (ACM, required by CloudFront)

---

## 1. Phase status

| Phase | Status | Notes |
|---|---|---|
| 1 — Scaffold | done (pre-existing) | Not built this session; verified present |
| 2 — Design tokens + signature | done (pre-existing) | See §6 discrepancy on the display font |
| 3 — Homepage content | done (pre-existing) | **Not re-verified against §0 confirmations** — see §5 |
| 4 — Blog engine | done | `articles.json` has the 5 filters + `All`; `published` is empty; blog index renders its empty state |
| 5 — Meta/SEO/a11y | done (pre-existing) | Canonical, OG, Twitter card, alt text, skip link, `noscript` reveal fallback all present. No full a11y audit run this session |
| 6 — Infrastructure | **done** | Provisioned via Terraform; both checkpoints handed off and completed |
| 7 — QA | **partial** | See §7 — live verification done, responsive/external-link passes not |
| 8 — Report | done | This file |

---

## 2. Resources created

All via Terraform in `infra/`. Nothing in this stack was created by hand.

### S3 — `davidprosperisinguzo.online`

Private origin bucket. Not an S3 website-hosting bucket (that endpoint is
HTTP-only and public by definition); it is a REST origin reached only by
CloudFront.

- All four public-access blocks: **on**
- Encryption: SSE-S3 (`AES256`)
- Versioning: enabled; non-current versions expire after 30 days
- Lifecycle: aborts incomplete multipart uploads after 7 days
- Bucket policy: `s3:GetObject` to the `cloudfront.amazonaws.com` service
  principal only, conditioned on `AWS:SourceArn` = this distribution — no other
  distribution, in any account, can use this bucket as an origin

### ACM — `arn:aws:acm:us-east-1:<ACCOUNT_ID>:certificate/75d1344b-2531-42e5-97e9-45998e214595`

- Region **us-east-1** (mandatory for CloudFront)
- Names: `davidprosperisinguzo.online` + `www.davidprosperisinguzo.online`
- Validation: DNS, **Issued**
- Serving cert verified live: `CN = davidprosperisinguzo.online`, issuer
  `Amazon RSA 2048 M01`, valid to **6 Mar 2027**

### CloudFront — `E1RAKX3SBLG42N`

- Domain: `d3w0zt21w510xn.cloudfront.net`
- Aliases: apex + `www`; TLS `sni-only`, min `TLSv1.2_2021`
- `default_root_object = index.html`, HTTP/2, IPv6 enabled
- Price class: **`PriceClass_200`** — deliberately not `PriceClass_100`, which
  excludes the African edge locations. Lagos has one and that is where most of
  this traffic originates
- Cache policy: AWS-managed `CachingOptimized` (`658327ea-…`)
- Response headers: AWS-managed `SecurityHeadersPolicy` (`67f7725c-…`) —
  replaces the security headers the old Nginx config set by hand. Verified
  live: `strict-transport-security: max-age=31536000`, `x-content-type-options: nosniff`
- Custom errors: `403 → 404` and `404 → 404`, both serving `/404.html`.
  The 403 mapping matters — with a `GetObject`-only policy S3 cannot say "not
  found" to a caller that may not list, so a missing page arrives as 403

### Origin Access Control — `E3U6Q9XP7PEHS0`

SigV4, `signing_behavior = always`, origin type `s3`. OAC rather than the
legacy Origin Access Identity.

### CloudFront Function — `davidops-directory-index`

Runtime `cloudfront-js-2.0`, viewer-request. **Not optional.** The site links
to `blog/` as a directory, and `default_root_object` only covers the
distribution root — without this, `/blog/` reaches S3 as the key `blog/`,
which does not exist, and 403s. This is the replacement for what Nginx
`try_files $uri $uri/ $uri.html` was doing under the dead plan.

### IAM

- OIDC provider `token.actions.githubusercontent.com`
- Role **`arn:aws:iam::<ACCOUNT_ID>:role/davidops-deploy`**, trust scoped to
  `repo:davidprosperisinguzo/dev.davidops:*` — corrected 22 Aug 2026, having
  originally been scoped to a repo name (`davidops`) that does not exist
- Inline policy `deploy-site`: `s3:PutObject/DeleteObject/GetObject` on the
  bucket contents, `s3:ListBucket` on the bucket, and
  `cloudfront:CreateInvalidation/GetInvalidation` on this distribution only

This role **survived** the pivot but its permissions did not — see §3.

### Route 53 — never provisioned

Confirmed: `aws route53 list-hosted-zones` returns **0**. DNS remains entirely
at Namecheap, $0/month, exactly as brief §0 and PROJECT_LOG §5 require.

---

## 3. Remnants of the EC2/Nginx/Certbot/Route53 plan — found and removed

**The old stack was never applied.** Evidence:

- No `terraform.tfstate` existed anywhere in the repo or filesystem
- The backend block in `versions.tf` was (and remains) commented out, so there
  was no remote state either
- At audit time the account had **zero** Route 53 hosted zones, zero S3
  buckets, zero IAM roles matching `davidops`, zero OIDC providers, zero ACM
  certificates and zero CloudFront distributions
- David confirmed directly that the infra had not been applied

**Caveat, stated plainly:** a per-region sweep for orphaned EC2 instances,
VPCs, security groups and Elastic IPs was started but stopped before
completion, at David's instruction that nothing had been applied. The
conclusion rests on the absence of state plus the zero-result global audit
above, not on an exhaustive regional scan. If certainty is wanted, a
region-by-region `describe-instances` would close it.

So the teardown was **code-level only — there was no running or billing
infrastructure to destroy.**

Deleted outright:

| File | What it defined |
|---|---|
| `infra/compute.tf` | `aws_instance.web`, Ubuntu 24.04 AMI lookup, key-pair data source |
| `infra/network.tf` | VPC `10.20.0.0/16`, IGW, two public subnets, route table + associations |
| `infra/security.tf` | `aws_security_group.web` + 4 rules — including **SSH open to `0.0.0.0/0`** |
| `infra/dns.tf` | `aws_route53_zone.site` and the apex/`www` A records |
| `infra/user-data.sh` | Nginx install + vhost, Certbot/Let's Encrypt bootstrap, retry systemd timer, SSM agent |

Removed from surviving files:

- `s3.tf` — the `davidops-deploy-<account>` artifacts bucket and its lifecycle,
  encryption and public-access-block resources (the tarball drop-point for the
  SSM release path). Rewritten entirely for the private site bucket
- `iam.tf` — `aws_iam_role.web`, its instance profile, the
  `AmazonSSMManagedInstanceCore` attachment, and the `read-deploy-bundles`
  policy. The deploy role's `ssm:SendCommand` / `ssm:GetCommandInvocation` /
  `ssm:ListCommandInvocations` statements were replaced with s3 sync +
  invalidation
- `variables.tf` — `instance_type`, `key_pair_name`, `admin_cidr`, `vpc_cidr`,
  `letsencrypt_email`
- `outputs.tf` — `nameservers`, `web_public_ip`, `instance_id`, `artifacts_bucket`
- `.github/workflows/deploy.yml` — the tarball-to-artifacts-bucket + SSM
  `AWS-RunShellScript` release path, replaced with sync + invalidation

No EC2, Nginx, Certbot or Route 53 reference remains in `infra/`.

---

## 4. Checkpoint values handed off

Both checkpoints from brief §6 were stopped at, handed over, and confirmed by
David before proceeding. Neither was polled or assumed.

### CHECKPOINT 1 — ACM DNS validation (step 3)

| Type | Host (Namecheap-relative) | Value |
|---|---|---|
| CNAME | `_7ed57c9df69ea1b6f68b9d50c0aca733` | `_c9281856c2cb4d96f014a6545991125e.jkddzztszm.acm-validations.aws` |
| CNAME | `_eeff493c4917ffcb5b5a7a6a5450e4fe.www` | `_11abfc9e4a91ada6b40ef468089d273b.jkddzztszm.acm-validations.aws` |

Confirmed not by guesswork but by ACM itself issuing the certificate —
`aws_acm_certificate_validation` completed, which only happens on a genuine
`Issued` state.

> **These two records must stay in Namecheap.** ACM re-checks them to
> auto-renew ahead of the March 2027 expiry. Deleting them as "clutter" breaks
> automatic renewal.

### CHECKPOINT 2 — DNS cutover (step 5)

| Type | Host | Value |
|---|---|---|
| ALIAS | `@` | `d3w0zt21w510xn.cloudfront.net` |
| CNAME | `www` | `d3w0zt21w510xn.cloudfront.net` |

Confirmed live: both hostnames resolve to CloudFront edge IPs and return
`Via: … .cloudfront.net`.

---

## 5. Content — what was and was not verified

Per the brief's standing rule, **nothing was invented.** No employment
history, dates, project details or certifications were written or altered this
session. Homepage content was inherited from earlier phases and treated as
David's.

Checks that were run:

- **AZ-305 appears nowhere** in `index.html`, `blog/`, `assets/` or
  `articles.json` — confirmed absent, per the brief's hard rule
- 7 certification cards present, each linking to a real verification URL
  (4 × Credly, UoPeople co-curricular, Udemy, Skilljar), matching PROJECT_LOG §4
- CV/résumé — **resolved.** `files/David-Prosper-Isinguzo-CV.pdf` is a real
  2-page PDF, already wired to both the nav `resume` link and the hero
  `Download CV` button. PROJECT_LOG §4 listed this as open/blocked; it is not

**Not verified:** the experience entries, project entries and tagline were not
re-confirmed against brief §0 this session. PROJECT_LOG §7 flags two of these
as still unresolved — see §8.

---

## 6. Discrepancy worth reconciling

**Display font.** Brief §1 specifies `Poppins 700` as the display font and
marks §1 as locked. PROJECT_LOG §2 records that David moved to **Space
Grotesk** after finding Poppins "too basic" for headers, choosing it from four
live-rendered options. `assets/tokens.css` implements Space Grotesk.

The implementation follows PROJECT_LOG (the later decision) and Space Grotesk
is correct. **Brief §1 is stale on this point** and should be updated so the
two documents stop disagreeing — the brief is meant to be canonical, and right
now it contradicts what shipped. No other §1 token diverges: background,
panel, border, text, muted, teal and teal-dim all match, as does Space Mono for
body/nav/labels and the `terraform output` terminal signature.

---

## 7. QA (Phase 7)

Done:

| Check | Result |
|---|---|
| Apex over HTTPS | **200**, `text/html; charset=utf-8` |
| `www` over HTTPS | **200** |
| `/blog/` (CloudFront Function) | **200** — directory rewrite works |
| Bad path → `/404.html` | **404** with the branded page, not S3 XML |
| TLS certificate | Valid, correct CN, no warning |
| Cache headers | HTML `max-age=0, must-revalidate`; hashed assets `max-age=31536000, immutable`; CV/images `max-age=86400` |
| Security headers | HSTS + `nosniff` present |
| Build determinism | `npm run build:all` produces no diff |
| Internal links | Every non-anchor internal href resolves to a file that exists |

Not done:

- **Mobile/responsive pass** — brief Phase 7 asks for one; not performed
- **External link check** — 11 outbound URLs (Credly ×4, UoPeople, Udemy,
  Skilljar, GitHub ×2, LinkedIn, one project repo) were enumerated but not
  fetched
- Cross-browser testing

---

## 8. Still open

1. **`.github/` is gitignored** (`.gitignore` line 13), so the deploy workflow
   is untracked and **cannot run on GitHub**. `AGENTS.md` is ignored on line 14
   too. Both look like leftovers rather than intent. This blocks the planned
   `infra.yaml` / `app.yaml` split.
2. **CloudAdvisory Oy** — is it still the most recent role, and should it show
   an end date? Flagged in brief §0 and PROJECT_LOG §7, still unconfirmed.
3. **Final project list and links** — brief §0 asks for 2–4 confirmed; still
   unconfirmed per PROJECT_LOG §7.
4. **Terraform state is local and gitignored.** Single point of failure, and no
   CI workflow can plan against it. The S3 + DynamoDB backend is scaffolded but
   commented out in `versions.tf`. Bootstrapping it is a prerequisite for any
   Terraform in CI. During this session the state was very nearly lost — the
   distribution was created in AWS while the apply was interrupted, and had to
   be recovered with `terraform import`. It imported with `0 to change`, so
   state and reality agree, but remote state would have removed the risk.
5. **The blog is empty** — `published: []` by design (brief Phase 4). The
   sre-runbooks postmortems remain the intended source of first posts.
6. **No custom 404 existed before this session.** The old Nginx config
   referenced `/404.html`, which was never in the repo. `404.html` was added
   this session because CloudFront rejects a custom error `response_code`
   without a `response_page_path`. It reuses the existing terminal signature
   and existing classes; it invents no facts and introduces no second motif.
7. **`articles.json` is uploaded to the bucket** though nothing fetches it at
   runtime (it is build-time input only). Harmless and non-sensitive, but it is
   a source file being published. Easy to exclude if unwanted.

---

## 9. Deploy path

`npm run deploy` → `scripts/deploy.sh`:

1. `npm run build:all` (skippable with `SKIP_BUILD=1`)
2. Three `aws s3 sync --delete` passes that **partition** the site — every file
   belongs to exactly one, so no pass can delete another's files:
   - versioned assets → `max-age=31536000, immutable` (safe: the HTML requests
     these with a `?v=` content hash, so a changed file is a changed URL)
   - `files/` + `images/` → `max-age=86400` (these have **no** `?v=` stamp and
     keep stable names — a year of immutable caching would strand anyone
     holding an old CV long after an invalidation cleared the edge)
   - HTML → `max-age=0, must-revalidate`, forced `text/html; charset=utf-8`
3. `cloudfront create-invalidation --paths "/*"`, then waits for completion

Bucket and distribution come from Terraform outputs locally; CI passes
`DEPLOY_BUCKET` / `DEPLOY_DISTRIBUTION_ID` as environment variables instead,
since it has no state file.

First deploy: 12 objects, invalidation `I8P750QR0X1AP6DFAH5SSHJXSA`, completed.

---

## 10. Cost

| | |
|---|---|
| Route 53 | **$0** — never provisioned |
| S3 | Within the always-free 5GB / 20k GET / 2k PUT; site is ~190KB |
| CloudFront | Within the always-free 1TB transfer / 10M requests monthly |
| CloudFront Function | 2M free invocations/month |
| ACM | Free for AWS-integrated services |
| Domain | Namecheap, already owned, renews Apr 2027 |

Effectively **$0/month** beyond the domain — and permanently free-tier rather
than 12-month, which was the core argument for the pivot in PROJECT_LOG §5.


Resume this session with:
claude --resume e9295bb7-892a-40b5-a53c-b5b21f110958