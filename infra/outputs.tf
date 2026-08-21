output "nameservers" {
  description = "Set these at the registrar. DNS will not resolve — and Certbot cannot issue a certificate — until you do."
  value       = aws_route53_zone.site.name_servers
}

output "site_url" {
  description = "Canonical URL once DNS has propagated and Certbot has issued."
  value       = "https://${var.domain_name}"
}

output "web_public_ip" {
  description = "Public IP of the instance. Auto-assigned, NOT static — it is released on stop and the Route53 records must be re-applied when it changes."
  value       = aws_instance.web.public_ip
}

output "deploy_role_arn" {
  description = "AWS_DEPLOY_ROLE repository variable for the deploy workflow."
  value       = aws_iam_role.deploy.arn
}

output "artifacts_bucket" {
  description = "AWS_ARTIFACTS_BUCKET repository variable for the deploy workflow."
  value       = aws_s3_bucket.artifacts.id
}

output "instance_id" {
  description = "AWS_INSTANCE_ID repository variable for the deploy workflow."
  value       = aws_instance.web.id
}
