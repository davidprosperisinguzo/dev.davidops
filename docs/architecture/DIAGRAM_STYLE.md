# Diagram style rules

Applies to any AWS/infrastructure diagram the agent draws for this repo,
draw.io or otherwise. Read this before drawing, not after — retrofitting a
diagram to match these rules is more work than starting correctly.

## Icons

- Use draw.io's built-in AWS shape library (search_shapes / the AWS4 set —
  same one loaded by `app.diagrams.net/?splash=0&libs=aws4`), not hand-drawn
  or generic colored badge icons. Every AWS-native resource gets its real
  AWS Architecture Icon, correctly color-coded by service category.
- Non-AWS / external elements (Namecheap, GitHub, a developer's laptop) get
  a plain grey generic icon — never an AWS-styled one. That contrast is the
  entire point: it tells the reader at a glance what's inside AWS's
  boundary and what isn't.
- If the built-in library is missing an icon, the official current package
  is at aws.amazon.com/architecture/icons/ (updated quarterly) — don't
  invent a substitute icon.

## Structure

- Every diagram gets an outer "AWS Cloud" (or "AWS Account") boundary
  container, even for a fully serverless architecture with no VPC. Label it
  generically — no account ID, no real ARNs, no distribution IDs on the
  rendered page.
- Only draw containers (VPC, subnet, AZ, region) that actually exist in the
  infra. davidops has none of these — don't add empty boundary boxes for
  structure that isn't there.
- Include a legend only if a boundary or color is carrying meaning beyond
  "this is an AWS icon." Don't add one for decoration.

## Accuracy

- Every box must trace to a real resource in infra/*.tf or a confirmed line
  in the latest report.md — never add something for visual completeness.
- Mark anything unconfirmed as "Unknown / not confirmed" rather than
  guessing a plausible-looking value.
- If infra/*.tf and the last report.md disagree, trust the live Terraform
  files and flag the discrepancy in the accompanying markdown.

## Output

- Native `.drawio` file plus a short markdown explainer alongside it, same
  pattern as `docs/architecture/aws-infrastructure-architecture.drawio` +
  `.md`.
