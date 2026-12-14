# Cheatsheet: HTTP

**URL:** `scheme://host:port/path?query#fragment` (the fragment never reaches the server).

**Message:** start line → headers → blank line → optional body.

| Method | Safe | Idempotent | Typical use |
|---|---|---|---|
| GET | ✅ | ✅ | read |
| HEAD | ✅ | ✅ | headers only |
| POST | ❌ | ❌ | create, actions |
| PUT | ❌ | ✅ | replace |
| PATCH | ❌ | ❌* | partial update |
| DELETE | ❌ | ✅ | delete |
| OPTIONS | ✅ | ✅ | CORS preflight |

\* PATCH can be made idempotent, but isn't guaranteed to be.

**Status codes:** 200 OK · 201 Created (+`Location`) · 202 Accepted · 204 No Content ·
304 Not Modified · 400 Bad Request · 401 unauthenticated · 403 forbidden · 404 Not Found ·
409 Conflict · 413 too large · 415 wrong content type · 429 rate limited (+`Retry-After`) ·
500 bug · 502/504 proxy problems · 503 not ready. Full list: `sidelines/http-status-codes.md`.

**Headers you'll use:** `Content-Type`, `Content-Length` (bytes), `Location`, `Cache-Control`,
`ETag` / `If-None-Match`, `Set-Cookie` / `Cookie`, `Origin`, `X-Forwarded-For` / `-Proto`,
`Retry-After`, `Content-Security-Policy`.

**REST:** plural-noun collections (`/api/decks`), item ids (`/api/decks/:id`), nest at most one
level (`/api/decks/:id/cards`), methods as verbs, honest status codes, one error shape
`{ error, details? }`.

**Caching:** hashed assets get `max-age=31536000, immutable`; `index.html` gets `no-cache`; user
data gets `private, no-cache` + ETag; auth responses get `no-store`.

**Statelessness:** each request stands alone, and cookies carry session identity.
