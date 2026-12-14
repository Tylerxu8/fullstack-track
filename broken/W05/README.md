# broken/W05: the page that won't sit still

A tiny React deck list with **one planted bug**. **AI off.** Reproduce it and use the
browser's tools before reading `src/App.jsx`.

## Run it

```bash
cd ~/dev/fullstack-track/broken/W05
npm install
npm run dev
```

Open <http://localhost:5174>.

## Reproduce

- **Expected:** "Loading…", then a list of three decks, then nothing else happens. One request.
- **Actual:** watch the "requests so far" counter, and your laptop's fan.

## Clues

1. Open DevTools → **Network**. How many requests for `decks.json`? Does it ever stop?
2. The data never changes, so why does the component keep rendering? What triggers each render?
3. W05D3 §5: what does an effect with *no* dependency array do, and what does `setDecks` with a
   brand-new array do?

Write the symptom, cause, and fix in `homework/W05D5.md` (B4). Then add the abort cleanup from
W05D2 too, and explain why StrictMode would have shown two requests even after your fix.
