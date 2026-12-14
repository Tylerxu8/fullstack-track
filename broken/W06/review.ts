// broken/W06: "what's the next card to review?" with ONE planted bug. Reproduce first, then read.
// Usage: node review.ts [ISO date]   (defaults to now)
import { readFileSync } from "node:fs";

interface Card {
  id: string;
  front: string;
  back: string;
  dueAt: string;
}

const cards = JSON.parse(readFileSync(new URL("./cards.json", import.meta.url), "utf8")) as Card[];

function nextDue(now: Date): Card {
  const due = cards
    .filter((card) => new Date(card.dueAt) <= now)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  return due[0] as Card;
}

const now = process.argv[2] ? new Date(process.argv[2]) : new Date();
const card = nextDue(now);
console.log(`As of ${now.toISOString().slice(0, 10)}, next up: ${card.front.toUpperCase()}`);
console.log(`(${cards.length} cards in the deck)`);
