# homework/

One file per lecture. Each one is your assignment for that day.

## How to answer

Every question has a `> Your answer:` block under it. Write your answer there, on the
lines starting with `>`. For longer answers, keep adding `>` lines. For coding
questions, the answer is a commit in `~/dev/studydeck`. Paste its short hash and a
one-line summary in the block.

```
**A2. (3 pts)** Why does …?

> Your answer:
> Because the server …
```

## Submitting

Commit the file in this repo: `git add homework/W01D1.md && git commit -m "W01D1 homework submitted"`.
After that, **don't change your original answers.** If you learn you were wrong, add a
`> Correction:` block underneath. Seeing the gap between the two is the point.

## Grading

Self-grade from `answers/W01D1.md`, or tell Claude `grade W01D1`. Either way, fill in
the score line at the top of the file. Passing is **70%** for daily homework and
**75%** for quizzes (`D5`) and the final exam (`W08D5`).

## Rules

- Closed book for "Stop and answer"-style recall questions, open book for everything
  else (lecture, Node docs, MDN). Each question says which.
- No AI for answers, ever. Claude only grades after you submit.
- Every question you miss goes into `review/decks/missed.csv`.
