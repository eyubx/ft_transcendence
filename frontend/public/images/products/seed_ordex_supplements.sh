#!/usr/bin/env bash
set -euo pipefail
CONTAINER="${DB_CONTAINER:-ordex_postgres}"
DB_USER="${DB_USER:-db_user}"
DB_NAME="${DB_NAME:-ordex_db}"
HERE="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
docker exec -i "$CONTAINER" psql -X -v ON_ERROR_STOP=1 -U "$DB_USER" -d "$DB_NAME" < "$HERE/seed_ordex_supplements.sql"
