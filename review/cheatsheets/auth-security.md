# Cheatsheet: Auth and Security

**Passwords:** scrypt (or Argon2id) + 16-byte random salt, stored as
`scrypt$N$salt$hash`. Compare with `timingSafeEqual`. A dummy hash for unknown emails. One error
message for every login failure.

**Sessions:** 32 random bytes → cookie `sid`. Store `sha256(token)`, `user_id`, `expires_at`.
Logout deletes the row.

**Cookie:** `HttpOnly; Secure (prod); SameSite=Lax; Path=/; Max-Age=…`.

**Authorization:** `requireUser` → 401. Owner-scope every query (`AND user_id = $n`), and return
404 for others' data. Test IDOR explicitly.

**OWASP Top 10 (2025):** #1 broken access control. Also injection, misconfiguration,
vulnerable components, authentication failures, and A10 error handling.

| Threat | Defense |
|---|---|
| SQL injection | `$n` parameters, allow-lists for identifiers |
| Command injection | `execFile` with an argument array |
| XSS | escape by default (React), CSP, HttpOnly |
| CSRF | SameSite=Lax, no state-changing GET, JSON-only bodies (415), Origin allow-list (403) |
| Brute force | rate limit per IP and per account (429 + Retry-After) |
| IDOR | owner-scoped SQL, 404 |
| Leaked secrets | env vars, `.env.example`, rotate on leak |
| Vulnerable deps | lockfile, `npm audit`, few dependencies |

**Headers:** `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`,
`X-Frame-Options: DENY` / `frame-ancestors 'none'`, CSP (`default-src 'none'` for the API,
`'self'` for HTML), `Cross-Origin-Resource-Policy`.

**CORS:** the browser enforces read permission across origins. It isn't API protection. Never
reflect Origin with credentials. WebSockets: check Origin yourself.

**Proxies:** `trust proxy` = exact hop count, or attackers spoof `X-Forwarded-For`.
