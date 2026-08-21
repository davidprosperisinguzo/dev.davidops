# One security group: the instance is now internet-facing directly, since
# TLS terminates on the box with Let's Encrypt rather than on a load balancer.
#
# Rules are standalone aws_security_group_rule resources rather than inline
# blocks — inline rules force the whole group to be replaced on any change,
# and cross-referencing groups inline creates a dependency cycle Terraform
# cannot resolve.

resource "aws_security_group" "web" {
  name        = "davidops-web"
  description = "Public HTTP/HTTPS to Nginx, SSH from the admin address only"
  vpc_id      = aws_vpc.site.id

  tags = { Name = "davidops-web-sg" }
}

resource "aws_security_group_rule" "web_in_http" {
  type              = "ingress"
  security_group_id = aws_security_group.web.id
  from_port         = 80
  to_port           = 80
  protocol          = "tcp"
  cidr_blocks       = ["0.0.0.0/0"]
  description       = "HTTP - required for the ACME http-01 challenge, then redirects to HTTPS"
}

resource "aws_security_group_rule" "web_in_https" {
  type              = "ingress"
  security_group_id = aws_security_group.web.id
  from_port         = 443
  to_port           = 443
  protocol          = "tcp"
  cidr_blocks       = ["0.0.0.0/0"]
  description       = "HTTPS"
}

resource "aws_security_group_rule" "web_in_ssh" {
  type              = "ingress"
  security_group_id = aws_security_group.web.id
  from_port         = 22
  to_port           = 22
  protocol          = "tcp"
  cidr_blocks       = [var.admin_cidr]
  description       = "Admin SSH. Currently open to 0.0.0.0/0 for testing - see var.admin_cidr"
}

resource "aws_security_group_rule" "web_out_all" {
  type              = "egress"
  security_group_id = aws_security_group.web.id
  from_port         = 0
  to_port           = 0
  protocol          = "-1"
  cidr_blocks       = ["0.0.0.0/0"]
  description       = "Package updates, ACME validation, outbound"
}
