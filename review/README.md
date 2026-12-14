# Review

Everything for keeping the course fresh after you finish it.

| Folder / file | What it is | When |
|---|---|---|
| `decks/W01.csv`–`W10.csv` | flashcards, ready to import into studydeck (W05D5) | daily |
| `decks/missed.csv` | questions you got wrong, added by grading | daily |
| `questions/W01.md`–`W08.md` | ten closed-book questions per week, with folded answers | weekly, or before an interview |
| `cheatsheets/` | one page per topic | quick refreshers |
| `comeback.md` | a 30-minute refresher per week | after a break |
| `cert-map.md` | exam objectives mapped to lectures | when you pick a certification |

Import every deck in one go (logged in, with your session cookie in `$COOKIE`):

```bash
for f in ~/dev/fullstack-track/review/decks/W*.csv; do
  name=$(basename "$f" .csv)
  id=$(curl -s -H "cookie: $COOKIE" -H "origin: http://localhost:3000" -H "content-type: application/json" \
        -d "{\"name\":\"Course $name\"}" http://localhost:3000/api/decks | node -pe 'JSON.parse(require("fs").readFileSync(0)).id')
  curl -s -H "cookie: $COOKIE" -H "origin: http://localhost:3000" -H "content-type: text/csv" \
       --data-binary @"$f" "http://localhost:3000/api/decks/$id/import"
done
```

(Or use the import page in the app, one file at a time.)
