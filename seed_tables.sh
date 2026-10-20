#!/usr/bin/env bash
set -euo pipefail

CONTAINER="${DB_CONTAINER:-ordex_postgres}"
DB_USER="${DB_USER:-db_user}"
DB_NAME="${DB_NAME:-ordex_db}"

if ! docker container inspect "$CONTAINER" >/dev/null 2>&1; then
  echo "Error: PostgreSQL container '$CONTAINER' was not found." >&2
  exit 1
fi
if [ "$(docker inspect -f '{{.State.Running}}' "$CONTAINER")" != "true" ]; then
  echo "Error: PostgreSQL container '$CONTAINER' is not running." >&2
  exit 1
fi

docker exec -i "$CONTAINER" psql -X -v ON_ERROR_STOP=1 -U "$DB_USER" -d "$DB_NAME" <<'SQL'
BEGIN;

INSERT INTO restaurant_tables (name, status, need_attention, created_at, updated_at)
SELECT
  'T-' || LPAD(n::text, 2, '0'),
  FALSE,
  FALSE,
  NOW(),
  NOW()
FROM generate_series(1, 20) AS n
WHERE NOT EXISTS (
  SELECT 1 FROM restaurant_tables AS t
  WHERE t.name = 'T-' || LPAD(n::text, 2, '0')
);

-- Test occupied tables without overwriting existing table states.
UPDATE restaurant_tables
SET status = TRUE, updated_at = NOW()
WHERE name IN ('T-03', 'T-05', 'T-08');

-- Test tables that need attention.
UPDATE restaurant_tables
SET need_attention = TRUE, updated_at = NOW()
WHERE name IN ('T-05', 'T-08');

COMMIT;

SELECT id, name, status, need_attention
FROM restaurant_tables
WHERE name ~ '^T-[0-9]{2}$'
ORDER BY name;
SQL

echo "Finished seeding restaurant tables. Existing rows were retained."
