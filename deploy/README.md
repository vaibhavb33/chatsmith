# Hosting dummydetail.com on the VPS

nginx serves the prebuilt `site/` folder from this repo. A cron job checks GitHub every 5 minutes and publishes new commits on `main`, so pushing to `main` updates the live site.

| Path on the server | What it is |
|---|---|
| `/var/www/dummydetail.com/repo` | Clone of this repo |
| `/var/www/dummydetail.com/public` | What nginx serves (copy of `site/`) |
| `/etc/nginx/sites-available/dummydetail.com` | Site config (certbot adds HTTPS here) |
| `/etc/nginx/snippets/dummydetail-headers.conf` | Security headers |
| `/etc/cron.d/dummydetail-deploy` | Auto-deploy every 5 minutes |
| `/var/log/dummydetail-deploy.log` | Deploy log |

## First-time setup

1. At the domain registrar, delete the parking/forwarding records and add:
   - `A  @    195.110.59.226`
   - `A  www  195.110.59.226`
2. SSH in (`ssh root@195.110.59.226`) and run:
   ```bash
   apt-get update && apt-get install -y git
   git clone https://github.com/vaibhavb33/chatsmith.git /var/www/dummydetail.com/repo
   bash /var/www/dummydetail.com/repo/deploy/vps-setup.sh
   ```
   If DNS hasn't reached the server yet, the script installs everything and tells you to run it again later for HTTPS.

## Everyday commands

```bash
bash /var/www/dummydetail.com/repo/deploy/update.sh --force   # publish now
tail -n 20 /var/log/dummydetail-deploy.log                     # recent deploys
nginx -t && systemctl reload nginx                             # after editing config
certbot renew --dry-run                                        # check auto-renewal
```

## Adding another website later

Each site gets its own folder and its own config file; `00-default` turns away unknown hostnames.

1. Put the site in `/var/www/example.com/public`.
2. Copy `deploy/nginx/dummydetail.com.conf` to `/etc/nginx/sites-available/example.com`, change `server_name`, `root` and the `www` redirect host, and remove the `dummydetail-headers` includes, or make that site its own headers snippet.
3. Run `ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/`, then `nginx -t && systemctl reload nginx`.
4. Get its certificate: `certbot --nginx --redirect -d example.com -d www.example.com`.
