// broken/W04: a two-user deck API with ONE planted security bug. Reproduce first, then read.
// (Passwords are omitted to keep it short: "login" just takes an email. Don't do this for real.)
import express from "express";
import { randomBytes } from "node:crypto";

const users = [
  { id: "u1", email: "alice@example.com" },
  { id: "u2", email: "bob@example.com" },
];
const decks = [
  { id: "1", ownerId: "u1", name: "Alice's private notes", cards: ["My bank PIN hint: dog's birthday"] },
  { id: "2", ownerId: "u2", name: "Bob's Spanish", cards: ["hola = hello"] },
];
const sessions = new Map(); // token → userId

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  const sid = /(?:^|;\s*)sid=([^;]+)/.exec(req.headers.cookie ?? "")?.[1];
  req.user = users.find((u) => u.id === sessions.get(sid)) ?? null;
  next();
});

app.post("/login", (req, res) => {
  const user = users.find((u) => u.email === req.body?.email);
  if (!user) return res.status(401).json({ error: "Invalid login" });
  const token = randomBytes(32).toString("base64url");
  sessions.set(token, user.id);
  res.cookie("sid", token, { httpOnly: true, sameSite: "lax" }).json({ id: user.id });
});

function requireUser(req, res, next) {
  if (!req.user) return res.status(401).json({ error: "Not logged in" });
  next();
}

app.get("/api/decks", requireUser, (req, res) => {
  res.json(decks.filter((d) => d.ownerId === req.user.id).map(({ id, name }) => ({ id, name })));
});

app.get("/api/decks/:id", requireUser, (req, res) => {
  const deck = decks.find((d) => d.id === req.params.id);
  if (!deck) return res.status(404).json({ error: "Deck not found" });
  res.json(deck);
});

app.listen(3004, () => console.log("broken/W04 on http://localhost:3004"));
