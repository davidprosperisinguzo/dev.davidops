# Pinned to us-east-1 via the provider alias — CloudFront will not accept a
# certificate issued anywhere else.
#
# Validation is DNS-based and the records are added by hand at Namecheap
# (brief §6, CHECKPOINT 1). There is deliberately no aws_route53_record here:
# Route 53 is never provisioned for this project, so Terraform has no way to
# write the validation records itself.
resource "aws_acm_certificate" "site" {
  provider = aws.us_east_1

  domain_name               = var.domain_name
  subject_alternative_names = ["www.${var.domain_name}"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

# Blocks until ACM reports the certificate Issued. The FQDNs below are only
# asserting which records we expect to exist — they are added manually, so
# this resource is what turns "David says the CNAMEs are in" into a verified
# fact before CloudFront is allowed to reference the certificate.
resource "aws_acm_certificate_validation" "site" {
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.site.arn
  validation_record_fqdns = [for o in aws_acm_certificate.site.domain_validation_options : o.resource_record_name]

  timeouts {
    create = "20m"
  }
}
