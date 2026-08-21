locals {
  origin_id = "s3-${aws_s3_bucket.site.id}"
}

# OAC is the current mechanism (Origin Access Identity is the legacy one).
# CloudFront signs each origin request with SigV4; the bucket policy in s3.tf
# is what trusts those signatures.
resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "davidops-site-oac"
  description                       = "OAC for ${aws_s3_bucket.site.id}"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_function" "directory_index" {
  name    = "davidops-directory-index"
  runtime = "cloudfront-js-2.0"
  comment = "Rewrite directory paths to their index.html"
  publish = true
  code    = file("${path.module}/functions/directory-index.js")
}

# AWS-managed policies, referenced by lookup rather than hardcoded ID.
data "aws_cloudfront_cache_policy" "optimized" {
  name = "Managed-CachingOptimized"
}

data "aws_cloudfront_response_headers_policy" "security" {
  name = "Managed-SecurityHeadersPolicy"
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  is_ipv6_enabled     = true
  comment             = "davidops — ${var.domain_name}"
  default_root_object = "index.html"
  aliases             = [var.domain_name, "www.${var.domain_name}"]

  # US, Canada, Europe, Israel, plus South Africa / Kenya / Middle East / Asia.
  # PriceClass_100 would drop the African edges, and Lagos is both where David
  # is and where most of this traffic will originate.
  price_class = "PriceClass_200"

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = local.origin_id
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  default_cache_behavior {
    target_origin_id       = local.origin_id
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true

    cache_policy_id            = data.aws_cloudfront_cache_policy.optimized.id
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.security.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.directory_index.arn
    }
  }

  # With a GetObject-only bucket policy, a missing key comes back as 403 —
  # S3 cannot say "not found" to a caller that is not allowed to list. Present
  # that as an honest 404 on the site's own error page.
  #
  # CloudFront rejects response_code without response_page_path: the two are
  # set together or not at all.
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 10
  }

  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 10
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate_validation.site.certificate_arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }
}
