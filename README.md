# Full-Stack Track

An eight-week, self-paced course that teaches full-stack web development by building
**studydeck**, a flashcard app with spaced repetition, accounts, a real database, a
React front end, and a production deploy. It's the fourth course in this format,
after [todo-track](https://github.com/Tylerxu8/todo-track),
[booksearch-track](https://github.com/Tylerxu8/booksearch-track), and art-studio-track.

This one is different in two ways:

1. **It's taught like a university course.** Each day is a lecture from your
   professor (me), written to you directly: what we covered last time, today's
   objectives, the material, "stop and answer" checks along the way, and a summary.
2. **There's no journal. There's homework.** Each lecture ends with an assignment you
   answer in writing, and it gets graded. See [Homework and grading](#homework-and-grading).

**The app and the course live in separate repos.** This repo (`fullstack-track`) is
the course: lectures, homework, answer keys, the review system, and deliberately broken
practice code. The app lives at
[Tylerxu8/studydeck](https://github.com/Tylerxu8/studydeck). You commit to that one
daily, deploy it, and put it in your portfolio. Every lecture says which repo a step
happens in.

**Pace:** ~2 hours/day, 5 days/week. Eight core weeks (`W01D1.md` to `W08D5.md`),
plus two optional weeks (`W09D1.md` to `W10D5.md`).

## The app

**studydeck** is a flashcard app. You make decks of cards (a question on the front,
the answer on the back) and review them. After each card you grade yourself:
*again*, *hard*, *good*, or *easy*. A **spaced-repetition scheduler** decides when the
card comes back: tomorrow if you struggled, in weeks if it was easy. Each day you only
see cards that are about to slip out of your memory.

By the end it has accounts and login, decks and cards stored in PostgreSQL, a JSON
API, a React front end, CSV import/export, a test suite, a Docker setup, CI, and a
public URL.

**And you'll use it to study this course.** `review/decks/` holds a CSV deck for every
week. From Week 5 on, you import them into studydeck and review the course with the
app you built.

## What you already know (and what's new)

From the last three tracks: DOM, events, modules, `fetch`, promises and `async`/`await`,
`localStorage`, pure functions, tests with Node's assertions, and deploying a static
site. All of that was **front end**. This course adds everything behind it:

| Week | Topic | New ideas |
|---|---|---|
| 1 | Node and servers | The Node runtime, npm, modules, the file system, raw `node:http`, HTTP itself |
| 2 | APIs | Express, REST design, the event loop, events, buffers, streams, child processes |
| 3 | Databases | SQL, PostgreSQL, schema design, migrations, `pg`, transactions, indexes |
| 4 | Accounts and security | Password hashing, sessions and cookies, authorization, OWASP, the scheduler |
| 5 | React | Components, state, effects, forms, routing, a client for your own API |
| 6 | TypeScript | Types across the stack, plus debugging and diagnostics |
| 7 | Shipping | Production config, Docker, CI, cloud basics, deploying |
| 8 | Finishing | Performance, testing strategy, architecture review, capstone, **final exam** |
| 9 *(optional)* | Data and real time | MongoDB, Redis, WebSockets |
| 10 *(optional)* | Beyond | GraphQL, background jobs, scaling, where to go next |

The old OpenJS Node.js Application Developer exam (JSNAD) was retired in September 2025,
but its topics (buffers, streams, events, child processes, the file system, process,
the module system, error handling, diagnostics, testing, the CLI, package.json, and
control flow) are still the core of Node. Every one of them is taught here; see
`review/cert-map.md`. **No certification exam is targeted yet.** If you pick one later
(AWS Certified Developer – Associate is the natural fit), an exam-prep module can be
added in Week 8 without changing anything else.

## Repo layout (this repo)

```
W01D1.md … W08D5.md   the core lectures, one per day
W09D1.md … W10D5.md   optional weeks
syllabus/             one page per week: objectives, schedule, what's graded
homework/             your assignments: you write your answers in these files
answers/              answer keys and rubrics: open only AFTER you submit
review/               the study system for coming back later (see below)
sidelines/            optional deeper reading, linked from lectures
broken/               deliberately broken code, one folder per week, for bug hunts
CLAUDE.md             the AI rules, including how Claude grades homework
```

## A day, step by step

1. Open the lecture (`W02D3.md`) and read it top to bottom. Do the work it describes
   in `~/dev/studydeck` as you go.
2. Answer the **Stop and answer** checks in your head or on paper as you hit them.
   Their answers are folded right under each one. Don't open them early.
3. Commit the app: `cd ~/dev/studydeck && git commit -am "W02D3: …"`.
4. Open `homework/W02D3.md`, write your answers under each question, and commit it
   here: `git commit -am "W02D3 homework submitted"`.
5. Grade it (see below), and fix anything you got wrong.

## Homework and grading

Each homework file has numbered questions with point values: short written answers,
"predict the output", "find the bug", small coding tasks in studydeck, and on Fridays
the weekly quiz. Write your answer in the `> Your answer:` block under each question.

**Submitting** means committing the file. Once it's committed, don't edit your
original answers. Add corrections underneath instead, so you can see your progress.

**Grading.** You have two options:

- **Self-grade:** open `answers/W02D3.md`. It has the key, a rubric for partial
  credit, and what a full-marks answer has to mention. Write your score at the top of
  your homework file.
- **Claude grades:** in this repo, tell Claude `grade W02D3`. It marks each answer
  against the rubric, explains what you missed, writes a score, and **never rewrites
  your answers**. This works in every week, even the AI-free ones, because grading
  only happens after you've submitted.

**Passing** is 70% on daily homework and 75% on the weekly quizzes and the final. Below
that, re-read the lecture section the rubric points to, then redo the missed questions
underneath your original answers.

**Every question you miss goes into your review deck.** Add it as a line to
`review/decks/missed.csv` (front = the question, back = the right answer). From Week 5
on you import that file into studydeck, and the scheduler makes sure your weak spots
come back.

## Coming back to study

The course is built for you to return to months later:

- **`review/comeback.md`:** a 30-minute refresher for each week. Start here if you've
  been away.
- **`review/cheatsheets/`:** one-page summaries (HTTP, Node core, the event loop,
  Express, SQL, auth, React, TypeScript, Docker and CI).
- **`review/questions/`:** a question bank per week with folded answers.
- **`review/decks/`:** the same questions as CSV decks to import into studydeck.
- **`review/cert-map.md`:** every core Node topic, mapped to the lecture that teaches it.

## AI rules (graduated)

| When | Rule |
|------|------|
| Weeks 1–2 | No AI for learning. Not for code, not for explanations. Grading after you submit is fine. |
| Weeks 3–5 | Claude may **explain** and diagnose. It never writes code for you. |
| Weeks 6–8 and optional weeks | Claude Code may write app code. You review every diff and never accept a change you can't explain out loud. |
| Foundations days (`D3` of every week) | No AI, whatever the week. |
| Homework, any week | Claude never writes your answers. It only grades them, after you submit. |

## Self-review (every Friday)

No mentor. Each `D5`: take the weekly quiz in the homework, demo the app to yourself and
try to break it, re-read the week's diffs (`git log -p` in `~/dev/studydeck`), and fix
that week's planted bug in `broken/` with AI off.

## Setup you'll need

- Node.js 22 or newer (you have it). Check with `node -v`.
- Homebrew, for PostgreSQL in Week 3.
- Docker Desktop (or OrbStack) in Week 7.
- A GitHub account (you have it) and a free account on a host (Render or similar) in Week 7.

## What "done" looks like (end of Week 8)

- studydeck is live at a public URL: you can sign up, make a deck, import a course deck
  as CSV, and review it on your phone.
- `npm test` passes locally and in CI on every push.
- Your homework folder has 40 graded assignments and a passed final exam.
- You can open any file in studydeck and explain every line out loud.
