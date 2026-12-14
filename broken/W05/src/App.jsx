// broken/W05: a deck list with ONE planted bug. Reproduce first, then read.
import { useEffect, useState } from "react";

let requests = 0;

export default function App() {
  const [decks, setDecks] = useState(null);

  useEffect(() => {
    requests++;
    fetch("/decks.json")
      .then((res) => res.json())
      .then(setDecks);
  });

  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 480, margin: "2rem auto" }}>
      <h1>Decks</h1>
      <p style={{ color: "gray" }}>requests so far: {requests}</p>
      {!decks ? (
        <p>Loading…</p>
      ) : (
        <ul>
          {decks.map((deck) => (
            <li key={deck.id}>
              {deck.name} ({deck.cardCount} cards)
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
