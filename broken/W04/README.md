# broken/W04: Bob can see too much

A two-user deck API with **one planted security bug**. **AI off.** Reproduce it before
reading `app.js`.

## Run it

```bash
cd ~/dev/fullstack-track/broken/W04
npm install
node app.js
```

## Reproduce

```bash
# Log in as Bob, saving his cookie
curl -s -c bob.txt -X POST localhost:3004/login -H "Content-Type: application/json" \
  -d '{"email":"bob@example.com"}'

curl -s -b bob.txt localhost:3004/api/decks        # Bob's list: only his deck ✓
curl -s -b bob.txt localhost:3004/api/decks/2      # Bob's deck ✓
curl -s -b bob.txt localhost:3004/api/decks/1      # ???
curl -s localhost:3004/api/decks/1                 # no cookie at all
```

- **Expected:** Bob gets a 404 for deck 1. It's Alice's, and Bob shouldn't even learn it exists.
- **Actual:** Bob reads Alice's private notes.

## Clues

1. The list endpoint is correct. Compare it line by line with the single-deck endpoint.
   What does one check that the other doesn't?
2. Is the request without a cookie handled correctly? What does that tell you about
   *authentication* vs. *authorization* here?
3. W04D2 §3: why is "fix it with an `if` in the route" weaker than the way studydeck's
   store is designed?

Write the symptom, cause, fix, and OWASP category in `homework/W04D5.md` (B4). Clean up:
`rm bob.txt`.
