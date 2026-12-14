# SQL Injection

*Goes with W03D4, and the W03 bug hunt.*

## How it works

Injection happens when **data is mixed into code**. Building SQL by gluing strings together lets
the data change the query's structure:

```js
const sql = `SELECT * FROM decks WHERE user_id = '${userId}' AND name = '${name}'`;
```

With `name = "x' OR '1'='1"` the query becomes:

```sql
SELECT * FROM decks WHERE user_id = 'u1' AND name = 'x' OR '1'='1'
```

`AND` binds tighter than `OR`, so the `OR '1'='1'` matches every row in the table: everyone's decks.
Worse inputs can read other tables (`UNION SELECT email, password_hash FROM users`), change data,
or, with some drivers that allow multiple statements, run anything (`'; DROP TABLE users; --`).

Even honest data breaks it: a deck called `O'Reilly` closes the string early and causes a syntax
error, a 500. That's how broken/W03 shows the bug.

## The fix: parameters

```js
await pool.query("SELECT * FROM decks WHERE user_id = $1 AND name = $2", [userId, name]);
```

The SQL text and the values travel **separately** to Postgres. The query is parsed first, with
placeholders, and the values are bound afterwards as pure data. No value, whatever characters it
contains, can change the structure. This isn't escaping. It's never mixing in the first place.

## Things parameters can't do

Placeholders stand for **values only**. You can't parameterize identifiers (table or column names),
keywords (`ASC`/`DESC`), or `LIMIT` in some databases. When those must vary, use an **allowlist**:

```js
const SORTS = { name: "d.name", created: "d.created_at" } as const;
const column = SORTS[req.query.sort as keyof typeof SORTS] ?? "d.created_at";
const direction = req.query.dir === "asc" ? "ASC" : "DESC";
const sql = `SELECT … ORDER BY ${column} ${direction}`;   // safe: only known strings
```

## LIKE patterns

`ILIKE $2` with `%${term}%` as the *value* is safe from injection. But `%` and `_` in the user's
term still act as wildcards. Escape them if literal matching matters:
`term.replace(/[\\%_]/g, "\\$&")`.

## Defense in depth

- **Least privilege:** the app's database user shouldn't own the schema or be a superuser. A
  migration user can have more rights than the runtime user.
- **Validation:** types and lengths at the boundary (W02D2) reduce what reaches the database.
- **Review:** `grep` for template strings containing SQL keywords (W08D4's checklist).
- **ORMs and query builders** parameterize for you, but still have raw-query escape hatches that
  bring the problem back.

## Its relatives

The same mistake, data treated as code, appears elsewhere: **command injection** (`exec` with a
string, so use `execFile`, W02D5), **NoSQL injection** (operators in filters, W09D1), **XSS**
(user data rendered as HTML, which React's escaping prevents unless you use
`dangerouslySetInnerHTML`), and **path traversal** (`../` in file names).
