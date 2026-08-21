# ── CHECKPOINT 1 (brief §6, step 3) ──────────────────────────────────────────
# Add these at Namecheap: Domain List → Manage → Advanced DNS → Add New Record,
# type CNAME. Namecheap appends the domain automatically, so the Host value is
# the record name with ".<domain>." stripped off — `acm_validation_records`
# below gives the Namecheap-ready form; `acm_validation_records_raw` gives the
# fully-qualified names ACM actually reports, for cross-checking.
output "acm_validation_records" {
  description = "CNAME records to add at Namecheap so ACM can validate the certificate. Host is Namecheap-relative."
  value = [
    for o in aws_acm_certificate.site.domain_validation_options : {
      for_domain = o.domain_name
      type       = o.resource_record_type
      host       = trimsuffix(trimsuffix(o.resource_record_name, "."), ".${var.domain_name}")
      value      = trimsuffix(o.resource_record_value, ".")
    }
  ]
}

output "acm_validation_records_raw" {
  description = "The same records exactly as ACM reports them, fully qualified."
  value = [
    for o in aws_acm_certificate.site.domain_validation_options : {
      name  = o.resource_record_name
      type  = o.resource_record_type
      value = o.resource_record_value
    }
  ]
}

output "certificate_arn" {
  description = "ACM certificate ARN (us-east-1)."
  value       = aws_acm_certificate.site.arn
}

output "site_bucket" {
  description = "Private origin bucket. Deploy target for `npm run deploy`."
  value       = aws_s3_bucket.site.id
}

# ── CHECKPOINT 2 (brief §6, step 5) ──────────────────────────────────────────
# At Namecheap: ALIAS record, Host `@`, value = this domain.
#               CNAME record, Host `www`, value = this domain.
output "cloudfront_domain" {
  description = "Distribution domain. Point the Namecheap ALIAS (@) and CNAME (www) at this."
  value       = aws_cloudfront_distribution.site.domain_name
}

output "cloudfront_distribution_id" {
  description = "Distribution ID. Used by the deploy script to create invalidations."
  value       = aws_cloudfront_distribution.site.id
}

output "deploy_role_arn" {
  description = "AWS_DEPLOY_ROLE repository variable for the deploy workflow."
  value       = aws_iam_role.deploy.arn
}

output "site_url" {
  description = "Canonical URL once DNS has propagated."
  value       = "https://${var.domain_name}"
}
