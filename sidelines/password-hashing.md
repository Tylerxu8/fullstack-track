# Password Hashing

*Goes with W04D1.*

## Why not just SHA-256?

Password hashes are stored so that a **stolen database** doesn't reveal passwords. Attackers then
guess passwords offline and hash each guess. SHA-256 is designed to be **fast**: a GPU computes
billions per second, so common and even moderately strong passwords fall quickly.

Password hashing functions are deliberately **slow** and **memory-hard** (they need lots of RAM per
guess, which GPUs and custom hardware have little of per core). That multiplies the attacker's cost
by orders of magnitude, while costing your server tens of milliseconds per login.

## Salt

A random **salt** per user (16 bytes is plenty) is fed into the hash and stored beside it. Two users
with the same password get different hashes, so:

- precomputed tables (rainbow tables) are useless, and
- attackers must crack each user separately instead of all users at once.

The salt isn't secret. A **pepper** is an extra secret (kept outside the database, for example in an
environment variable) mixed in too. It helps only if the database leaks without the app's secrets.

## The algorithms

| Algorithm | Notes |
|---|---|
| **Argon2id** | Winner of the Password Hashing Competition (2015). The current first choice. Tunable memory, iterations, and parallelism. |
| **scrypt** | Memory-hard, built into Node's `crypto` for years. Studydeck uses it. |
| **bcrypt** | Older, CPU-hard but not memory-hard, still acceptable. Truncates passwords at 72 bytes. |
| **PBKDF2** | Not memory-hard. Use only where required (FIPS), with very high iteration counts. |

## Tuning

OWASP's Password Storage Cheat Sheet publishes current minimum parameters. Check it, because
recommendations rise as hardware gets faster. As of recent editions, they're roughly:

- Argon2id: 19 MiB memory, 2 iterations, parallelism 1.
- scrypt: N = 2^17, r = 8, p = 1.
- bcrypt: cost 10 or more.

Studydeck's W04D1 uses scrypt with **N = 2^15**, which is fast enough for a test suite that creates
many users. For production, consider N = 2^17, which needs about 128 MiB per hash, so set
`maxmem: 256 * 1024 * 1024`. Measure the time on your production hardware and aim for something like
50–250 ms per hash.

Because studydeck stores the parameters with each hash (W04D1's format), you can raise them later:
on a user's next successful login, verify with the old parameters, then **rehash** with the new ones.

## Argon2 in Node

Recent Node versions include Argon2 in `node:crypto` (it may print an experimental warning):

```js
import { argon2, randomBytes } from "node:crypto";

argon2("argon2id", {
  message: password,
  nonce: randomBytes(16),     // the salt
  parallelism: 1,
  tagLength: 32,
  memory: 19456,              // KiB (19 MiB)
  passes: 2,
}, (err, hash) => { … });
```

Before that, the `argon2` npm package was the standard way.

## Other essentials

- Compare hashes with `crypto.timingSafeEqual` (W04D1).
- Rate limit login attempts (W04D4), and consider checking new passwords against known-breached
  lists (the Have I Been Pwned range API lets you check without sending the password).
- Allow long passwords and paste. Don't impose composition rules. Length beats complexity.
