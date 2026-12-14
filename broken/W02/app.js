// broken/W02: a tiny Express deck API with ONE planted bug. Reproduce first, then read.
import express from "express";

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const decks = [{ id: "1", name: "Node basics", cards: [] }];

const app = express();
app.use(express.json());

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? "Internal server error" : err.message });
});

app.get("/api/decks", (req, res) => res.json(decks));

app.post("/api/decks/:id/cards", (req, res) => {
  const deck = decks.find((d) => d.id === req.params.id);
  if (!deck) throw new HttpError(404, "Deck not found");
  const { front, back } = req.body ?? {};
  if (!front || !back) throw new HttpError(400, "front and back are required");
  const card = { id: String(deck.cards.length + 1), front, back };
  deck.cards.push(card);
  res.status(201).json(card);
});

app.listen(3002, () => console.log("broken/W02 on http://localhost:3002"));
