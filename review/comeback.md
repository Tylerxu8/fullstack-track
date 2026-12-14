# Coming Back

Away for a while? Each block below is a **30-minute refresher** for one week: read, answer, do.
Run them in order after a long break, or pick the week that feels rustiest.

The same routine every time:

1. **5 min:** read the week's cheatsheet section.
2. **10 min:** answer `review/questions/W0N.md` closed book, then check.
3. **10 min:** the hands-on task below.
4. **5 min:** review the due cards in studydeck. Add anything you missed to `review/decks/missed.csv`.

| Week | Cheatsheet | Hands-on (10 min) |
|---|---|---|
| W01 | `http.md`, `node-core.md` | Write a raw `node:http` server with `GET /health` and a JSON 404, from memory. Test it with curl. |
| W02 | `event-loop.md`, `express.md` | Predict, then run, a script mixing `nextTick`, promises, `setTimeout`, and `setImmediate`, as `.mjs` and `.cjs`. |
| W03 | `sql.md` | In `psql`, write the deck list query with card counts (LEFT JOIN, `count(c.id)::int`), then `EXPLAIN ANALYZE` the due query. |
| W04 | `auth-security.md` | Write the IDOR test from memory (two users, cross access → 404). Then list studydeck's CSRF layers. |
| W05 | `react.md` | Build a tiny component that fetches a list in an effect with an AbortController cleanup and handles loading, error, and empty states. |
| W06 | `typescript.md` | Write `isRecord`, a discriminated `LoadState<T>`, and an exhaustive `switch` with `never`. Run `tsc`. |
| W07 | `docker-ci.md` | Rebuild the studydeck image, run it with Compose, and run the smoke test against it. |
| W08 | `sql.md` (pagination), `http.md` (caching) | Run autocannon against `/api/decks` and read p50 and p99. Find one uncovered branch in the coverage report. |
| W09 | (lectures) | Explain CAP and read-your-writes out loud in two minutes. Then sketch the live-update path for two instances. |
| W10 | (lectures) | Write an idempotent job handler for "award a badge," and estimate requests per second for 500k daily users. |

**The rustiest week?** Redo its `broken/` bug hunt with AI off. That reactivates practical knowledge
faster than anything else.

**Big break (months)?** Go through all the cheatsheets in one sitting, then take the final exam
(`homework/W08D5.md`) again in a copy, and let the score tell you which weeks to revisit.
