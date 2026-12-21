#!/usr/bin/env bash
# Déploie le site sur Cloudflare Workers (OpenNext).
#
# OpenNext écrit des chemins absolus entre apostrophes dans le code généré :
# un dossier dont le nom contient une apostrophe (« 2026's Projects ») casse le
# build. On copie donc le projet dans un dossier temporaire avant de déployer.
#
# Usage : pnpm deploy:cf   (ou bash scripts/deploy.sh)
set -euo pipefail

SITE_URL="${NEXT_PUBLIC_SITE_URL_PRODUCTION:-https://stephania-tigri.abdelfadelsaliou.workers.dev}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORK="$(mktemp -d -t tigri-deploy-XXXXXX)"
trap 'rm -rf "$WORK"' EXIT

echo "Copie du projet dans $WORK"
tar -C "$ROOT" \
  --exclude=./studio --exclude=./.next --exclude=./.open-next --exclude=./.git \
  -cf - . | tar -C "$WORK" -xf -

cd "$WORK"
NEXT_PUBLIC_SITE_URL="$SITE_URL" pnpm run deploy
