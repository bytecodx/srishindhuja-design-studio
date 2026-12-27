#!/usr/bin/env bash
set -euo pipefail

# Weekly manual Postgres backup script for Srishindhuja Design Studio.
# Stores backups OUTSIDE the git repository so secrets/customer data are never committed.
# Note: Database backups do NOT include Supabase Storage image files.

if [ -z "${DIRECT_URL:-}" ]; then
  echo "Error: DIRECT_URL environment variable is required (session pooler port 5432)." >&2
  exit 1
fi

BACKUP_DIR="${BACKUP_DIR:-$HOME/srishindhuja-backups}"
mkdir -p "$BACKUP_DIR"

TIMESTAMP="$(date +%Y-%m-%d_%H%M%S)"
OUT_FILE="$BACKUP_DIR/srishindhuja_db_$TIMESTAMP.dump"

pg_dump --format=custom --no-owner --no-acl "$DIRECT_URL" -f "$OUT_FILE"

echo "Backup saved to: $OUT_FILE"
echo "Reminder: Database backups do NOT include Supabase Storage product images."
