# Cheatsheet: SQL and Postgres

```sql
CREATE TABLE decks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (length(name) BETWEEN 1 AND 100),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX cards_deck_due_idx ON cards (deck_id, due_at);
```

```sql
INSERT INTO decks (user_id, name) VALUES ($1, $2) RETURNING id, name, created_at AS "createdAt";
SELECT d.id, d.name, count(c.id)::int AS "cardCount",
       count(c.id) FILTER (WHERE c.due_at <= now())::int AS "dueCount"
FROM decks d LEFT JOIN cards c ON c.deck_id = d.id
WHERE d.user_id = $1 GROUP BY d.id ORDER BY d.created_at DESC;
UPDATE decks SET name = COALESCE($3, name) WHERE id = $1 AND user_id = $2 RETURNING …;
DELETE FROM decks WHERE id = $1 AND user_id = $2;
```

- `IS NULL`, never `= NULL`. No `ORDER BY` means no order. Single quotes for values, double for
  identifiers.
- INNER = matches only. LEFT = all left rows. After a LEFT JOIN, use `count(col)`, not `count(*)`.
- `WHERE` before grouping, `HAVING` after.
- Keyset pagination: `WHERE (created_at, id) > ($2, $3) ORDER BY created_at, id LIMIT 51`.

**pg:** `new Pool()`, `pool.query(sql, params)`; transactions on one `client` from
`pool.connect()`, `release()` in `finally`. `count`/`bigint` come back as strings, so use `::int`.

**Error codes:** `22P02` invalid input · `23502` not null · `23503` FK · `23505` unique ·
`23514` check.

**Transactions:** `BEGIN … COMMIT/ROLLBACK`. Read Committed by default. Lost updates are prevented
by `UPDATE … SET x = x + 1` or `SELECT … FOR UPDATE`. Queues use `FOR UPDATE SKIP LOCKED`.

**Indexes:** B-tree, composite left to right. PKs are indexed automatically, FKs are not. Check
with `EXPLAIN ANALYZE` (Index Scan vs. Seq Scan).

**psql:** `\dt` `\d table` `\x` `\q` · `psql studydeck`.
