# The key pair already exists in the account; look it up rather than managing
# it, so Terraform never tries to create or destroy it. This also fails fast
# with a clear error if the key is missing from var.region -- key pairs do not
# span regions.
data "aws_key_pair" "admin" {
  key_name = var.key_pair_name
}

data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"] # Canonical

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd-gp3/ubuntu-noble-24.04-amd64-server-*"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

resource "aws_instance" "web" {
  ami                    = data.aws_ami.ubuntu.id
  instance_type          = var.instance_type
  subnet_id              = aws_subnet.public[0].id
  vpc_security_group_ids = [aws_security_group.web.id]

  # Dynamic public IP, not an Elastic IP: AWS assigns one at launch and
  # releases it on stop. Stated explicitly here rather than inherited from the
  # subnet's map_public_ip_on_launch so the intent is visible at the instance.
  # This must stay true -- with no NAT gateway, an instance without a public
  # address has no outbound path, so user-data could not install packages and
  # the SSM agent could not register.
  associate_public_ip_address = true
  key_name                    = data.aws_key_pair.admin.key_name
  iam_instance_profile        = aws_iam_instance_profile.web.name

  user_data = templatefile("${path.module}/user-data.sh", {
    domain = var.domain_name
    email  = var.letsencrypt_email
  })
  user_data_replace_on_change = true

  root_block_device {
    volume_type = "gp3"
    volume_size = 8
    encrypted   = true
  }

  metadata_options {
    http_tokens   = "required" # IMDSv2 only
    http_endpoint = "enabled"
  }

  tags = { Name = "davidops-web" }
}

