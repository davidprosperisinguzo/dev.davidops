# davidprosperisinguzo.online

Portfolio and blog for **David Prosper Isinguzo**, Cloud DevOps Engineer.

Static HTML and CSS, no framework and no build step for the pages themselves.
The only generated content is the blog listing, rendered from a JSON manifest.
The site is provisioned as Terraform and deployed by GitHub Actions — the
infrastructure is part of the portfolio, not just where it lives.

## Layout

```
index.html            homepage — hero, about, experience, skills,
                      projects, certifications, blog, contact
blog/index.html       blog listing (generated — see below)
articles.json         blog manifest; source of truth for the listing
assets/
  tokens.css          design tokens: palette, type, spacing, motion
  base.css            reset, nav, buttons, footer, terminal component
  home.css            homepage sections
  blog.css            blog index
  article.css         a single post
  site.js             theme toggle, mobile nav, scroll reveal, filters
scripts/
  build.mjs           renders articles.json into the listing markers
  stamp-css.mjs       content-hash cache-busting on asset links
images/               headshot (square crop + original)
files/                CV PDF served by the nav and hero download links
infra/                Terraform: VPC, EC2, Certbot, Route53, IAM, S3
.github/workflows/    deploy pipeline
```

## Local development

```bash
npm run start      # serve on http://localhost:8080
npm run build      # regenerate blog listings from articles.json
npm run build:css  # re-stamp asset links with content hashes
npm run build:all  # both, in order — run before committing
```

Nothing to install: `scripts/` uses only the Node standard library, and
`npm start` uses Python's `http.server`.

## Publishing a post

See [PUBLISHING.md](PUBLISHING.md). Short version: write `blog/<slug>.html`,
add an entry to `articles.json`, run `npm run build:all`, commit both.

## Design

The palette, type system, and terminal signature block are fixed — read
[AGENTS.md](AGENTS.md) before changing anything visual. There is exactly one
visual motif on this site (the `terraform output` terminal card); adding a
second competing one is the main way to break the design.

## Infrastructure

`infra/` provisions the whole stack:

| Resource | Why |
|---|---|
| VPC + 2 public subnets | network isolation; the instance sits in the first |
| EC2 `t3.micro` | Origin running Nginx; free-tier eligible |
| Certbot + Let's Encrypt | TLS issued and renewed on the instance itself |
| Route53 hosted zone | apex + `www`, both A records to the instance IP |
| S3 bucket | short-lived deploy bundles, expired after 7 days |
| IAM + GitHub OIDC | CI assumes a role; there are no long-lived AWS keys |

**There is no ALB and no ACM certificate.** ACM certificates can only be
attached to integrated AWS services — ALB, CloudFront, API Gateway — and cannot
be installed on Nginx running on a bare EC2 instance. TLS is therefore issued
on the box by Certbot against Let's Encrypt. Adding an ALB purely to hold an
ACM certificate would cost roughly $16–18/month for no benefit here.

Security groups use standalone `aws_security_group_rule` resources rather than
inline blocks: inline rules force the whole group to be replaced on any change,
and cross-referencing groups inline produces a dependency cycle Terraform
cannot resolve.

### How TLS gets issued

`user-data.sh` installs Certbot and registers two systemd units:

- `davidops-certbot.timer` — retries initial issuance every 10 minutes, and
  disables itself once a certificate exists. It checks that the domain already
  resolves to this instance before each attempt, so failed runs don't burn
  Let's Encrypt rate limits. On a first apply this **will** fail until you've
  pointed the registrar at the Route53 nameservers; that's expected.
- `certbot.timer` — the packaged renewal timer, twice daily, handles everything
  after the first issuance.

To watch it: `journalctl -u davidops-certbot -f`.

### Running cost

| Item | Cost |
|---|---|
| Route53 hosted zone | **$0.50/month flat.** Not free-tier eligible at any account age. DNS queries at personal-site volume are fractions of a cent. |
| EC2 `t3.micro` | Free-tier eligible — 750 hrs/month for the first 12 months on a new account, which covers one instance running continuously. ~$9/month on-demand after that, or if the account's free tier is already used. Graviton `t4g.*` types are **not** in the free tier; the separate `t4g.small` trial ended 31 Dec 2025. |
| Public IPv4 address | ~$3.65/month. Since 1 Feb 2024 AWS bills **every** public IPv4 at $0.005/hr — an auto-assigned instance IP costs exactly the same as an Elastic IP. New accounts get 750 hrs/month free for 12 months. |
| S3 deploy bundles | Negligible; objects expire after 7 days. |
| TLS certificate | $0 — Let's Encrypt. |

### No Elastic IP

There is deliberately no `aws_eip`. Be aware of what that does and does not buy:

- **It saves nothing.** Both an Elastic IP attached to a running instance and an
  auto-assigned public IP are billed at the same $0.005/hr. The old rule where
  an attached EIP was free ended on 1 Feb 2024.
- **It costs stability.** The auto-assigned address is released when the
  instance stops. After any stop/start the Route53 records point at an address
  that is no longer yours, and the site is down until `terraform apply` updates
  them. Certbot renewal will also fail while DNS is stale.

Re-adding it is an `aws_eip` resource plus pointing the two records at
`aws_eip.web.public_ip` instead of `aws_instance.web.public_ip`.

### SSH is currently open

`var.admin_cidr` defaults to `0.0.0.0/0` — port 22 is reachable from anywhere,
for testing convenience. The instance is key-only (Ubuntu images ship with
`PasswordAuthentication no`), so this is not immediately exploitable, but it
does expose the SSH daemon to internet-wide scanning and brute-force noise.
Set `admin_cidr` to your own `/32` in `terraform.tfvars` before this stops
being a test box.

### First apply

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars
terraform init
terraform apply
```

Defaults are region `eu-west-2` and the existing `secret-access` key pair.
Key pairs are region-scoped, so confirm it is actually there first:

```bash
aws ec2 describe-key-pairs --region eu-west-2 --query "KeyPairs[].KeyName"
```

If `secret-access` was created in a different region, `terraform apply` fails
at the `aws_key_pair` data lookup — either create it in `eu-west-2` or point
`key_pair_name` at one that exists there.

Then set the `nameservers` output at your registrar. Nothing works until you
do: DNS won't resolve, and Certbot can't complete the http-01 challenge, so the
site will stay on plain HTTP until the nameservers are live and the retry timer
fires.

Finally set these as **repository variables** (Settings → Secrets and variables
→ Actions → Variables) from the remaining Terraform outputs:

| Variable | From output |
|---|---|
| `AWS_DEPLOY_ROLE` | `deploy_role_arn` |
| `AWS_ARTIFACTS_BUCKET` | `artifacts_bucket` |
| `AWS_INSTANCE_ID` | `instance_id` |
| `AWS_REGION` | your `region` |
| `SITE_DOMAIN` | `davidprosperisinguzo.online` |

## Deploys

Push to `main`. The workflow builds, verifies the tree is clean, uploads a
bundle to S3, and runs the release on the instance over SSM — no inbound SSH
from the runner, which is why the SSH security group rule stays scoped to a
single admin address.
