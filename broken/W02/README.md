# broken/W02: the API that answers in HTML

A small Express API with **one planted bug**. **AI off.** Reproduce it and collect clues
before reading `app.js`.

## Run it

```bash
cd ~/dev/fullstack-track/broken/W02
npm install
node app.js
```

## Reproduce

```bash
# 1. works
curl -i -X POST localhost:3002/api/decks/1/cards -H "Content-Type: application/json" -d '{"front":"Q","back":"A"}'
# 2. invalid JSON: a JSON error, as designed
curl -i -X POST localhost:3002/api/decks/1/cards -H "Content-Type: application/json" -d '{"front":'
# 3. missing deck: ???
curl -i -X POST localhost:3002/api/decks/999/cards -H "Content-Type: application/json" -d '{"front":"Q","back":"A"}'
# 4. missing fields: ???
curl -i -X POST localhost:3002/api/decks/1/cards -H "Content-Type: application/json" -d '{}'
```

- **Expected:** requests 3 and 4 return JSON errors (`{"error": "Deck not found"}`) like request 2.
- **Actual:** they return an HTML page. A front end calling `res.json()` on that would crash.

## Clues

1. Look at the `Content-Type` of responses 2, 3, and 4. Are the status codes right even
   when the body is wrong?
2. Request 2's error came from `express.json()`. Requests 3 and 4 came from the route. What's
   different about *where* each error starts, relative to the error handler?
3. Re-read W02D1 §2: in which direction do errors travel through the middleware list?

Write the symptom, cause, and fix in `homework/W02D5.md` (B4).
