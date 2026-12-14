# broken/W03: the search that can't find O'Reilly

Deck search over a real Postgres table, with **one planted bug**. **AI off.**

## Set up and run

```bash
cd ~/dev/fullstack-track/broken/W03
createdb broken_w03
psql broken_w03 -f setup.sql
npm install
node app.js
```

## Reproduce

```bash
curl -s "localhost:3003/api/decks?q=node"          # 2 results
curl -s "localhost:3003/api/decks?q=reilly"        # 1 result
curl -s "localhost:3003/api/decks?q=O'Reilly"      # ???
```

- **Expected:** the third search finds "O'Reilly Node notes".
- **Actual:** `{"error":"Internal server error"}`.

## Clues

1. What does the server's terminal print for the failing request? Which part of SQL is it
   complaining about?
2. Try this one (it contains spaces, so let curl encode it):
   `curl -s --get localhost:3003/api/decks --data-urlencode "q=x' OR name <> '"`.
   How many decks come back, and why is that alarming?
3. Which W03D4 rule does `app.js` break?

Write the symptom, the cause, the fix, and what an attacker could do in
`homework/W03D5.md` (B4). Then fix it and confirm all three searches work.

Clean up afterwards: `dropdb broken_w03`.
