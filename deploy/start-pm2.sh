#!/usr/bin/env bash
#
# Production start script for PM2.
#
# Usage:
#   pm2 start deploy/start-pm2.sh --name emdad-khodro-ali
#
# Why this wrapper instead of `npm run start:prod`:
# - It works for temporary IP-only deployments where NEXT_PUBLIC_SITE_URL is
#   http:// (scripts/check-env.mjs requires https).
# - It prepares .env for Next.js without exporting ADMIN_PASSWORD_HASH into the
#   shell. If the scrypt hash is exported first, dotenv-expand turns its "$"
#   separators into empty variables and admin login breaks.
#
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_DIR"

if [ ! -f .env ]; then
  echo "Missing .env in $APP_DIR. Copy .env.example to .env and fill it first." >&2
  exit 1
fi

# Load .env for PORT, HOSTNAME, DB_PATH, AUTH_SECRET, etc. The scrypt hash is
# removed right after: it must be loaded by Next from the standalone .env copy
# below, otherwise dotenv-expand turns its "$" separators into empty variables.
set -a
. ./.env
set +a
unset ADMIN_PASSWORD_HASH

# Create the .env copy that Next.js standalone loads from its own directory.
# Escape "$" in ADMIN_PASSWORD_HASH so dotenv-expand preserves the scrypt hash.
node <<'NODE'
const fs = require("fs");

const source = fs.readFileSync(".env", "utf8");
const lines = source.split(/\r?\n/).map((line) => {
  if (!line.startsWith("ADMIN_PASSWORD_HASH=")) return line;

  let value = line.slice("ADMIN_PASSWORD_HASH=".length).trim();
  if (
    (value.startsWith("'") && value.endsWith("'")) ||
    (value.startsWith('"') && value.endsWith('"'))
  ) {
    value = value.slice(1, -1);
  }

  // Normalise already-escaped values as well: "\$" -> "\$".
  value = value.replace(/\\?\$/g, "\\$");
  return "ADMIN_PASSWORD_HASH=" + value;
});

fs.writeFileSync(".next/standalone/.env", lines.join("\n"));
NODE

# These are read by .next/standalone/server.js before Next loads .env.
export NODE_ENV="${NODE_ENV:-production}"
export PORT="${PORT:-3000}"
export HOSTNAME="${HOSTNAME:-127.0.0.1}"

# Next does not copy static assets into the standalone folder automatically.
mkdir -p .next/standalone/.next/static .next/standalone/public
cp -r .next/static/. .next/standalone/.next/static/
cp -r public/. .next/standalone/public/

exec node .next/standalone/server.js
