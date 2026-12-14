# broken/W01: the server that dies

A stripped-down deck API with **one planted bug**. **AI off.** Don't read
`server.js` until you've reproduced the bug and collected clues.

## Run it

```bash
cd ~/dev/fullstack-track/broken/W01
node server.js
```

## Reproduce

In a second terminal:

```bash
curl -i localhost:3001/api/decks          # fine
curl -i localhost:3001/api/decks/1        # fine
curl -i localhost:3001/api/decks/999      # looks fine… a 404, as expected
curl -i localhost:3001/api/decks          # ???
```

- **Expected:** the last request lists the decks again.
- **Actual:** `curl: (7) Failed to connect`. The server is gone.

## Collect clues before reading code

1. Look at the **server's** terminal after the third request. What's the error's name
   or code? Which line does the stack trace point to?
2. Does the 404 response itself arrive correctly? (Look at curl's output.)
3. Does `/api/decks/1` ever crash the server? Why is only *missing* decks a problem?

Then read `server.js` and find the bug. Write the symptom, cause, and fix in
`homework/W01D5.md` (B4). There are two reasonable fixes. One fixes the cause and the
other makes the server survive this kind of bug. Find both.
