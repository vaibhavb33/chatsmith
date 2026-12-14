#!/usr/bin/env bash
# Pull the latest main branch and publish the prebuilt site/ folder.
# Run by cron every 5 minutes; does nothing when GitHub has no new commit.
#   bash deploy/update.sh            # update if there is a new commit
#   bash deploy/update.sh --force    # publish even if nothing changed
set -euo pipefail
# Wrapped in main() so bash reads the whole file before git reset rewrites it.
main() {

BASE=${DEPLOY_BASE:-/var/www/dummydetail.com}
REPO=$BASE/repo
PUBLIC=$BASE/public
exec 9>/tmp/dummydetail-deploy.lock
flock -n 9 || exit 0                 # another run is in progress

cd "$REPO"
git fetch --quiet --depth 1 origin main
OLD=$(git rev-parse HEAD)
NEW=$(git rev-parse origin/main)
if [ "$OLD" = "$NEW" ] && [ "${1:-}" != "--force" ] && [ -f "$PUBLIC/index.html" ]; then exit 0; fi

git reset --quiet --hard origin/main
[ -f site/index.html ] || { echo "$(date -Is) site/index.html missing in $NEW; not publishing"; exit 1; }

mkdir -p "$PUBLIC"
# Copy new files first and remove old ones afterwards, so pages are never missing mid-deploy.
rsync -a --delete-after --exclude='.*' site/ "$PUBLIC/"
chown -R www-data:www-data "$PUBLIC" 2>/dev/null || true
echo "$(date -Is) published ${NEW:0:7}"
}
main "$@"
