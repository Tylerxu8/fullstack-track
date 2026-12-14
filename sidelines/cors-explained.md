# CORS, Explained

*Goes with W04D3–W04D4 and W05D2.*

## The same-origin policy

An **origin** is scheme + host + port: `https://studydeck.example.com:443`. Browsers enforce the
**same-origin policy**: JavaScript on one origin **can't read responses** from another origin. If
it could, any website you visit could `fetch("https://yourbank.com/api/account")`, with your cookies
attached, and read the result.

Note what's restricted: **reading the response**. Many cross-origin *requests* are still sent:
forms, images, scripts, and simple fetches. That's why CSRF exists (W04D3): the attacker doesn't
need to read the response to cause damage with the request.

## CORS relaxes the policy

**Cross-Origin Resource Sharing** lets a server say "this other origin may read my responses":

```
Access-Control-Allow-Origin: https://app.example.com
```

So CORS is not a protection. It's a controlled **exception** to one. A server with no CORS headers
is the most restrictive. Adding `Access-Control-Allow-Origin: *` opens reading to everyone.

## Simple requests vs. preflight

A **simple request** (GET, HEAD, or POST with a form-like `Content-Type`: `text/plain`,
`application/x-www-form-urlencoded`, `multipart/form-data`, and no custom headers) is sent directly.
The browser checks the CORS headers on the response before letting JavaScript read it.

Anything else, like a POST with `Content-Type: application/json`, a PUT or DELETE, or a custom
header, triggers a **preflight**: the browser first sends

```
OPTIONS /api/decks
Origin: https://evil.example
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type
```

and only sends the real request if the server answers with matching `Access-Control-Allow-*`
headers. Studydeck's `requireSafeBody` (W04D4) relies on this: by requiring JSON, every cross-site
write needs a preflight, which studydeck never approves.

## Credentials

Cross-origin `fetch` doesn't send cookies unless the code says `credentials: "include"`, and then the
response is only readable if the server sends **both** an exact origin (not `*`) **and**
`Access-Control-Allow-Credentials: true`.

## Why studydeck needs none of this

The Vite proxy in development (W05D2) and Express serving the client in production (W07D1) make the
browser see **one origin**, so there are no cross-origin requests to allow. That's simpler and
safer. You'd configure CORS (the `cors` middleware, with an explicit origin list) only if the API
served other origins, like a separate frontend domain or third-party sites.

## Common mistakes

- Reflecting whatever `Origin` arrives back into `Access-Control-Allow-Origin` with credentials
  allowed. That lets every site read your users' data.
- Thinking CORS stops requests from reaching your server. It doesn't, and curl ignores it entirely.
  It only governs what *browsers* let *scripts* read.
- Forgetting that WebSockets aren't covered by CORS at all (W09D4).
