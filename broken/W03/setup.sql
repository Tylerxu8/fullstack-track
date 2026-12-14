DROP TABLE IF EXISTS decks;
CREATE TABLE decks (
  id   serial PRIMARY KEY,
  name text NOT NULL
);
INSERT INTO decks (name) VALUES
  ('Node basics'), ('HTTP'), ('O''Reilly Node notes'), ('Event loop'), ('Postgres');
