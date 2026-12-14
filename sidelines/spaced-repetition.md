# Spaced Repetition

*Goes with W04D5. This is why studydeck exists.*

## The forgetting curve

In the 1880s, Hermann Ebbinghaus memorized nonsense syllables and measured how quickly he forgot
them. Memory decayed fast at first, then more slowly: the **forgetting curve**. He also found that
each review, done as the memory was fading, made the next decay slower.

Decades of research since then have confirmed two robust effects:

- **The spacing effect:** reviews spread out over time beat the same number of reviews crammed
  together, for long-term retention.
- **The testing effect (retrieval practice):** actively recalling an answer strengthens memory
  more than re-reading it. That's why flashcards show the question first, and why this course's
  homework is closed book.

Spaced repetition combines them: test yourself on each item just before you'd forget it, and push
the next review further out each time you succeed.

## SM-2

Piotr Woźniak's **SM-2** algorithm (1987, for the SuperMemo software) is the ancestor of most
flashcard schedulers, including Anki's classic one. In its original form:

- Each card has an **easiness factor (EF)**, starting at 2.5.
- After each review you grade recall from 0 to 5.
- If the grade is below 3, repetitions restart (interval 1 day).
- Otherwise the intervals are 1 day, then 6 days, then the previous interval × EF.
- EF changes after each review: EF' = EF + (0.1 − (5 − q) × (0.08 + (5 − q) × 0.02)), with a minimum
  of 1.3. Easy answers raise it and hard ones lower it.

## Studydeck's variant

Studydeck's W04D5 scheduler is **SM-2-like**, simplified to four buttons like Anki's:

- **again:** repetitions reset, due again in 10 minutes, ease −0.2.
- **hard:** interval × 1.2 (at least 1 day), ease −0.15.
- **good:** 1 day, then 3 days, then interval × ease.
- **easy:** 4 days, then interval × ease × 1.3, ease +0.15.
- Ease never drops below 1.3.

So "good" five times in a row gives 1, 3, 8, 20, and 50 days. The shorter second step (3 days
instead of SM-2's 6) is a deliberate choice for learners still building a habit.

## Beyond SM-2

Modern schedulers fit a model of *your* memory to *your* review history. **FSRS** (Free Spaced
Repetition Scheduler), now built into Anki, models each card's stability and difficulty and
schedules for a target retention you choose (say, 90%). It needs fewer reviews than SM-2 for the
same retention. Implementing it in studydeck would make a good post-course project.

## Using it well

- Make cards **atomic**: one fact per card. "What does ACID stand for?" is one card per letter, or one
  card for the whole acronym, not a paragraph.
- Write cards in your own words, and understand before memorizing.
- Review **daily**, even for five minutes. Missing days piles up the due queue.
- Grade honestly. "Good" on a card you half-remembered just schedules the next failure.
