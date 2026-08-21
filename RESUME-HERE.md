# Resume point — davidops infra (written mid-session, power loss risk)

## AWS resources that EXIST RIGHT NOW (account 557864980733)

| Resource | Identifier |
|---|---|
| S3 bucket | `davidprosperisinguzo.online` (private, versioned, SSE-S3) |
| ACM cert (us-east-1) | `arn:aws:acm:us-east-1:557864980733:certificate/75d1344b-2531-42e5-97e9-45998e214595` — **Issued** |
| CloudFront distribution | **`E1RAKX3SBLG42N`** — status **Deployed** |
| CloudFront domain | **`d3w0zt21w510xn.cloudfront.net`** |
| Origin Access Control | `E3U6Q9XP7PEHS0` |
| CloudFront Function | `davidops-directory-index` |
| GitHub OIDC provider | `token.actions.githubusercontent.com` |
| Deploy role | `arn:aws:iam::557864980733:role/davidops-deploy` |

## IF THE STATE FILE IS LOST OR INCOMPLETE

`infra/terraform.tfstate` is gitignored. A backup was copied to `~/davidops-tfstate-backup-*.json`.

The distribution was created in AWS but the apply may have been killed before
Terraform recorded it. Check first:

    terraform -chdir=infra state list | grep cloudfront_distribution

If that prints nothing, DO NOT re-apply — it would try to create a second
distribution and fail on duplicate CNAMEs. Import the existing one instead:

    terraform -chdir=infra import aws_cloudfront_distribution.site E1RAKX3SBLG42N
    terraform -chdir=infra apply   # should then only create aws_s3_bucket_policy.site

## NEXT STEP — CHECKPOINT 2 (brief §6 step 5), not yet done

Add at Namecheap (Advanced DNS), and DELETE any default parking records first
(CNAME `www` -> parkingpage.namecheap.com, and any URL Redirect on `@`):

| Type | Host | Value | TTL |
|---|---|---|---|
| ALIAS Record | `@` | `d3w0zt21w510xn.cloudfront.net` | Automatic |
| CNAME Record | `www` | `d3w0zt21w510xn.cloudfront.net` | Automatic |

LEAVE the two `_`-prefixed ACM validation CNAMEs in place — ACM re-checks them
on renewal. Removing them can break automatic cert renewal.

## THEN

1. `npm run deploy`  (build -> s3 sync -> CloudFront invalidation; bucket is empty until this runs)
2. Verify `https://davidprosperisinguzo.online` and `https://www.davidprosperisinguzo.online` — HTTPS, no cert warning, `/blog/` resolves
3. Write `report.md` per brief §8 (Phase 8) — the last outstanding deliverable

## Still open (do not invent answers — ask David)
- Is CloudAdvisory Oy confirmed as most recent role, and does it show an end date?
- Which 2-4 projects and links are final?
