// broken/W03: deck search with ONE planted bug. Reproduce first, then read.
import express from "express";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL ?? "postgres://localhost:5432/broken_w03" });
const app = express();

app.get("/api/decks", async (req, res) => {
  const q = req.query.q ?? "";
  const { rows } = await pool.query(
    `SELECT id, name FROM decks WHERE name ILIKE '%${q}%' ORDER BY name`,
  );
  res.json(rows);
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(3003, () => console.log("broken/W03 on http://localhost:3003"));
