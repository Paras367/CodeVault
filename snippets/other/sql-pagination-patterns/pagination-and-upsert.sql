-- CVX-OTHER-003 | patterns (PostgreSQL syntax; SQLite uses ? placeholders and supports ON CONFLICT too)

-- 1) Keyset pagination: stable and fast on large tables. Index: (created_at DESC, id DESC)
SELECT id, title, created_at
FROM posts
WHERE (created_at, id) < ($1, $2)          -- last row of previous page
ORDER BY created_at DESC, id DESC
LIMIT 20;

-- 2) Offset pagination: simple, slower on deep pages
SELECT id, title FROM posts ORDER BY id LIMIT $1 OFFSET $2;

-- 3) Soft delete view
CREATE VIEW active_posts AS SELECT * FROM posts WHERE deleted_at IS NULL;

-- 4) Idempotent upsert (requires UNIQUE(email))
INSERT INTO users (email, name)
VALUES ($1, $2)
ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, updated_at = now()
RETURNING id;
