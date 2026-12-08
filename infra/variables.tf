variable "region" {
  description = "AWS region for the S3 origin bucket. CloudFront is global and ACM is pinned to us-east-1 regardless of this value."
  type        = string
  default     = "eu-west-2"
}

variable "domain_name" {
  description = "Apex domain served by this stack. The www subdomain is derived from it."
  type        = string
  default     = "davidprosperisinguzo.online"
}

variable "github_repo" {
  description = "owner/name of the repo allowed to assume the deploy role via OIDC."
  type        = string
  default     = "davidprosperisinguzo/dev.davidops"
}
