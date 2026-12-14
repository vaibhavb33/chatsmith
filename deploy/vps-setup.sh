#!/usr/bin/env bash
# One-time setup of dummydetail.com on an Ubuntu VPS (nginx + Let's Encrypt + auto-deploy).
# Safe to run again: it skips what is already done and never removes other sites.
#
#   git clone https://github.com/vaibhavb33/chatsmith.git /var/www/dummydetail.com/repo
#   sudo bash /var/www/dummydetail.com/repo/deploy/vps-setup.sh
set -euo pipefail

DOMAIN=dummydetail.com
BASE=/var/www/$DOMAIN
REPO=$BASE/repo
PUBLIC=$BASE/public
REPO_URL=https://github.com/vaibhavb33/chatsmith.git
CERT_EMAIL=${CERT_EMAIL:-dummydetaills@gmail.com}   # Let's Encrypt expiry notices

[ "$(id -u)" = 0 ] || { echo "Run as root: sudo bash $0"; exit 1; }
say() { printf '\n\033[1;35m==> %s\033[0m\n' "$*"; }

say "Installing nginx, git, certbot, rsync"
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y nginx git rsync certbot python3-certbot-nginx

say "Getting the site from GitHub"
mkdir -p "$BASE"
if [ ! -d "$REPO/.git" ]; then git clone --depth 1 "$REPO_URL" "$REPO"; fi
bash "$REPO/deploy/update.sh" --force

say "Configuring nginx"
install -m 644 "$REPO/deploy/nginx/dummydetail-headers.conf" /etc/nginx/snippets/dummydetail-headers.conf
install -m 644 "$REPO/deploy/nginx/00-default.conf" /etc/nginx/sites-available/00-default
ln -sf /etc/nginx/sites-available/00-default /etc/nginx/sites-enabled/00-default
rm -f /etc/nginx/sites-enabled/default
# Don't overwrite the site file once certbot has added HTTPS to it.
if ! grep -q "managed by Certbot" "/etc/nginx/sites-available/$DOMAIN" 2>/dev/null; then
  install -m 644 "$REPO/deploy/nginx/$DOMAIN.conf" "/etc/nginx/sites-available/$DOMAIN"
fi
ln -sf "/etc/nginx/sites-available/$DOMAIN" "/etc/nginx/sites-enabled/$DOMAIN"
nginx -t
systemctl enable --now nginx
systemctl reload nginx

say "Firewall"
if command -v ufw >/dev/null; then
  ufw allow OpenSSH >/dev/null      # keep SSH open before anything else
  ufw allow 'Nginx Full' >/dev/null
  ufw --force enable >/dev/null
  ufw status | sed -n '1,12p'
fi

say "Auto-deploy: check GitHub for updates every 5 minutes"
cat > /etc/cron.d/dummydetail-deploy <<EOF
*/5 * * * * root bash $REPO/deploy/update.sh >> /var/log/dummydetail-deploy.log 2>&1
EOF
chmod 644 /etc/cron.d/dummydetail-deploy

say "HTTPS certificate"
MYIP=$(hostname -I | awk '{print $1}')
APEX_IP=$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)
WWW_IP=$(getent ahostsv4 "www.$DOMAIN" | awk 'NR==1{print $1}' || true)
if [ "$APEX_IP" = "$MYIP" ] && [ "$WWW_IP" = "$MYIP" ]; then
  certbot --nginx --non-interactive --agree-tos -m "$CERT_EMAIL" --redirect \
    -d "$DOMAIN" -d "www.$DOMAIN"
  systemctl reload nginx
  say "Done: https://$DOMAIN is live"
else
  cat <<EOF

The site is installed, but DNS doesn't point here yet, so HTTPS was skipped.
  This server:      $MYIP
  $DOMAIN      -> ${APEX_IP:-not set}
  www.$DOMAIN  -> ${WWW_IP:-not set}

At your domain registrar, set:
  A   @    $MYIP
  A   www  $MYIP
(and delete any parking/forwarding records). When both point here, run this
script again, or just:
  sudo certbot --nginx --redirect -m $CERT_EMAIL --agree-tos -d $DOMAIN -d www.$DOMAIN
EOF
fi
