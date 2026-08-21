#!/bin/bash
# Bootstrap: Nginx, SSM, and a Let's Encrypt certificate.
#
# Terraform renders this with templatefile(), which consumes dollar-brace
# sequences as expressions. Every shell variable below is therefore written
# unbraced -- $DOMAIN rather than the braced form -- so it survives templating.
# The only substitutions intended here are the templatefile inputs: the domain
# and the Certbot registration address.
set -euo pipefail

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y nginx rsync awscli unzip curl certbot python3-certbot-nginx

# SSM is how CI reaches this box — no inbound SSH from the runner.
snap install amazon-ssm-agent --classic 2>/dev/null || true
systemctl enable --now snap.amazon-ssm-agent.amazon-ssm-agent.service 2>/dev/null || \
  systemctl enable --now amazon-ssm-agent 2>/dev/null || true

install -d -o ubuntu -g www-data -m 2775 "/var/www/${domain}"

# server_name must name the real hosts: `certbot --nginx` locates the block to
# edit by matching it, and will not touch a catch-all.
cat > "/etc/nginx/sites-available/${domain}" <<'NGINX'
server {
    listen 80;
    listen [::]:80;
    server_name ${domain} www.${domain};

    root /var/www/${domain};
    index index.html;

    location = /health {
        access_log off;
        add_header Content-Type text/plain;
        return 200 "ok\n";
    }

    # Hashed assets are immutable; HTML must always revalidate.
    location ~* \.(css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    location ~* \.(jpg|jpeg|png|webp|svg|ico|woff2|pdf)$ {
        expires 30d;
        add_header Cache-Control "public";
        try_files $uri =404;
    }

    location / {
        add_header Cache-Control "no-cache";
        try_files $uri $uri/ $uri.html =404;
    }

    error_page 404 /404.html;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    gzip on;
    gzip_types text/css application/javascript image/svg+xml application/json;
    gzip_min_length 512;
}
NGINX

rm -f /etc/nginx/sites-enabled/default
ln -sf "/etc/nginx/sites-available/${domain}" "/etc/nginx/sites-enabled/${domain}"

# Placeholder until the first deploy lands.
cat > "/var/www/${domain}/index.html" <<'HOLD'
<!doctype html><meta charset="utf-8"><title>provisioning</title>
<body style="background:#0a0e13;color:#7c8b99;font-family:monospace;padding:3rem">
$ terraform apply — complete. Awaiting first deploy.
</body>
HOLD
chown ubuntu:www-data "/var/www/${domain}/index.html"

nginx -t
systemctl enable --now nginx
systemctl reload nginx

# ── Let's Encrypt ────────────────────────────────────────────────────────────
# The http-01 challenge needs the domain already resolving to this instance, so
# on a first apply this will fail — the registrar nameservers won't be set yet.
# A retry timer runs every 10 minutes until issuance succeeds, then disables
# itself. Renewals afterwards are handled by the packaged certbot.timer.
cat > /usr/local/bin/davidops-certbot <<'CERTBOT'
#!/bin/bash
set -euo pipefail

DOMAIN="${domain}"
EMAIL="${email}"

if [ -d "/etc/letsencrypt/live/$DOMAIN" ]; then
    echo "certificate already present — disabling bootstrap timer"
    systemctl disable --now davidops-certbot.timer || true
    exit 0
fi

# Only attempt issuance once DNS actually points here, otherwise every failed
# run burns Let's Encrypt rate limit.
TOKEN=$(curl -sf -X PUT http://169.254.169.254/latest/api/token \
    -H 'X-aws-ec2-metadata-token-ttl-seconds: 60') || exit 1
MY_IP=$(curl -sf -H "X-aws-ec2-metadata-token: $TOKEN" \
    http://169.254.169.254/latest/meta-data/public-ipv4) || exit 1
RESOLVED=$(getent hosts "$DOMAIN" | awk '{ print $1 }' | head -1 || true)

if [ "$RESOLVED" != "$MY_IP" ]; then
    echo "waiting on DNS: $DOMAIN resolves to '$RESOLVED', this host is $MY_IP"
    exit 1
fi

certbot --nginx \
    -d "$DOMAIN" -d "www.$DOMAIN" \
    --non-interactive --agree-tos --no-eff-email \
    -m "$EMAIL" --redirect

echo "certificate issued — disabling bootstrap timer"
systemctl disable --now davidops-certbot.timer || true
CERTBOT
chmod +x /usr/local/bin/davidops-certbot

cat > /etc/systemd/system/davidops-certbot.service <<'UNIT'
[Unit]
Description=Obtain the initial Let's Encrypt certificate
After=network-online.target nginx.service
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/local/bin/davidops-certbot
UNIT

cat > /etc/systemd/system/davidops-certbot.timer <<'UNIT'
[Unit]
Description=Retry initial certificate issuance until DNS is pointed here

[Timer]
OnBootSec=2min
OnUnitActiveSec=10min
Unit=davidops-certbot.service

[Install]
WantedBy=timers.target
UNIT

systemctl daemon-reload
systemctl enable --now davidops-certbot.timer
systemctl enable --now certbot.timer   # packaged renewal timer, runs twice daily
systemctl start davidops-certbot.service || true
