# The domain is registered elsewhere, so Terraform owns the hosted zone and the
# registrar is pointed at its nameservers (see the `nameservers` output).
#
# Cost: a Route53 hosted zone is $0.50/month flat and is NOT free-tier eligible
# at any account age. Query charges for personal-site traffic are fractions of
# a cent. This is expected, not a misconfiguration.
resource "aws_route53_zone" "site" {
  name = var.domain_name
}

# Both records point straight at the instance's public IP. There is no ALB and
# no ACM certificate: ACM can only attach to integrated services (ALB,
# CloudFront, API Gateway), never to Nginx on a bare EC2 host. TLS is issued on
# the instance by Certbot — see user-data.sh.
#
# WARNING: there is no Elastic IP, so this address is auto-assigned and is
# RELEASED whenever the instance stops. After any stop/start these records are
# stale and the site is down until `terraform apply` refreshes them.
resource "aws_route53_record" "apex" {
  zone_id = aws_route53_zone.site.zone_id
  name    = var.domain_name
  type    = "A"
  ttl     = 300
  records = [aws_instance.web.public_ip]
}

resource "aws_route53_record" "www" {
  zone_id = aws_route53_zone.site.zone_id
  name    = "www.${var.domain_name}"
  type    = "A"
  ttl     = 300
  records = [aws_instance.web.public_ip]
}
