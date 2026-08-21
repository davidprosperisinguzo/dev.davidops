terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # Remote state. Bootstrap the bucket and lock table once, out of band,
  # then uncomment — shared state lives outside the stack it manages, so
  # `terraform destroy` here can never take the backend with it.
  #
  # backend "s3" {
  #   bucket         = "davidops-tfstate"
  #   key            = "site/terraform.tfstate"
  #   region         = "eu-west-2"
  #   dynamodb_table = "davidops-tflock"
  #   encrypt        = true
  # }
}

provider "aws" {
  region = var.region

  default_tags {
    tags = {
      Project   = "davidops-site"
      ManagedBy = "terraform"
      Owner     = "david-prosper-isinguzo"
    }
  }
}

# CloudFront only accepts certificates from us-east-1, no matter where the
# rest of the stack lives. This alias exists solely so ACM lands there.
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"

  default_tags {
    tags = {
      Project   = "davidops-site"
      ManagedBy = "terraform"
      Owner     = "david-prosper-isinguzo"
    }
  }
}
