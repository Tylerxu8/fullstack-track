# broken/W06: it typechecks, so it works… right?

A small TypeScript script with **one planted bug**. **AI off.** And today, debug with the
**inspector**, not `console.log`.

## Run it

```bash
cd ~/dev/fullstack-track/broken/W06
npm install
npm run typecheck                 # passes, no errors
node review.ts 2026-02-15         # works
node review.ts 2026-06-01         # works
node review.ts 2025-12-01         # ???
```

- **Expected:** for a date before any card is due, a friendly "nothing due" message.
- **Actual:** `TypeError: Cannot read properties of undefined (reading 'front')`.

## Debug it with the inspector

```bash
node --inspect-brk review.ts 2025-12-01
```

Open `chrome://inspect`, click inspect, set a breakpoint on the `return` line in `nextDue`, and
resume. What's in `due` when it pauses? What is `due[0]`?

## Clues

1. `tsconfig.json` has `noUncheckedIndexedAccess`. So what type does `tsc` think `due[0]` has,
   *before* the `as`?
2. Delete `as Card` and run `npm run typecheck`. What does `tsc` say now?
3. W06D3 §3: which soundness hole is this?

Write the symptom, cause, fix, and why `tsc` was silent in `homework/W06D5.md` (B4).
