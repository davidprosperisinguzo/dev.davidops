variable "region" {
  description = "AWS region to deploy into."
  type        = string
  default     = "eu-west-2"
}

variable "domain_name" {
  description = "Apex domain served by this stack."
  type        = string
  default     = "davidprosperisinguzo.online"
}

variable "instance_type" {
  description = "EC2 instance type. t3.micro is x86_64 and free-tier eligible; if you switch to a t4g.* Graviton type you must also change the AMI filter to arm64."
  type        = string
  default     = "t3.micro"
}

variable "key_pair_name" {
  description = "Name of an EXISTING EC2 key pair to authorise for the ubuntu user. Key pairs are region-scoped, so this must exist in var.region."
  type        = string
  default     = "secret-access"
}

variable "admin_cidr" {
  description = "CIDR permitted to reach SSH. Open to the world for testing; narrow to your own /32 before this is anything but a test box."
  type        = string
  default     = "0.0.0.0/0"
}

variable "vpc_cidr" {
  description = "CIDR block for the site VPC."
  type        = string
  default     = "10.20.0.0/16"
}

variable "github_repo" {
  description = "owner/name of the repo allowed to assume the deploy role via OIDC."
  type        = string
  default     = "davidprosperisinguzo/davidops"
}

variable "letsencrypt_email" {
  description = "Registration address for Let's Encrypt — receives expiry warnings if renewal ever stops working."
  type        = string
  default     = "davidprosperisinguzo@gmail.com"
}
