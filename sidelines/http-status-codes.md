# HTTP Status Codes Worth Knowing

*Goes with W01D3.*

The first digit is the class: **1xx** informational, **2xx** success, **3xx** redirection,
**4xx** the client's fault, **5xx** the server's fault. Clients that don't know a code treat it
like the x00 of its class.

## 2xx

| Code | Use it when | Studydeck |
|---|---|---|
| 200 OK | general success with a body | GET, PATCH |
| 201 Created | a resource was created; add a `Location` header | POST /api/decks |
| 202 Accepted | accepted for processing later | enqueueing a job (W10D2) |
| 204 No Content | success with no body | DELETE |

## 3xx

| Code | Meaning |
|---|---|
| 301 / 308 | moved permanently (308 keeps the method and body) |
| 302 / 307 | found / temporary redirect (307 keeps the method) |
| 303 See Other | "go GET this other URL", e.g. after a form POST |
| 304 Not Modified | your cached copy is still good (W08D1) |

## 4xx

| Code | Use it when | Studydeck |
|---|---|---|
| 400 Bad Request | malformed or invalid input | validation errors |
| 401 Unauthorized | not authenticated (really "unauthenticated") | no or invalid session |
| 403 Forbidden | authenticated but not allowed, or refused | bad Origin (W04D4) |
| 404 Not Found | no such resource, *or* not yours (don't reveal existence) | other users' decks |
| 405 Method Not Allowed | wrong method for this URL; add `Allow` | |
| 409 Conflict | conflicts with current state | duplicate email |
| 413 Content Too Large | body over the limit | JSON body limit |
| 415 Unsupported Media Type | wrong `Content-Type` | `requireSafeBody` |
| 422 Unprocessable Content | well-formed but semantically invalid | (some APIs use it instead of 400) |
| 429 Too Many Requests | rate limited; add `Retry-After` | login limiter |

## 5xx

| Code | Meaning |
|---|---|
| 500 Internal Server Error | an unexpected bug. Log it with the request id, and don't leak details |
| 502 Bad Gateway | a proxy got a bad response from upstream (your app crashed?) |
| 503 Service Unavailable | temporarily unable, e.g. not ready (W07D1); add `Retry-After` |
| 504 Gateway Timeout | a proxy gave up waiting for upstream |

## Two judgment calls

- **401 vs. 403:** "Who are you?" vs. "I know who you are, and no."
- **403 vs. 404 for others' data:** 404 avoids confirming the resource exists. Studydeck uses 404.
