// broken/W01: a tiny deck API with ONE planted bug. Don't read this file first.
// Reproduce the bug using README.md, then debug.
import http from "node:http";

const decks = [
  { id: "1", name: "Node basics" },
  { id: "2", name: "HTTP" },
];

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const parts = url.pathname.split("/").filter(Boolean);
  console.log(req.method, url.pathname);

  if (req.method === "GET" && parts[0] === "api" && parts[1] === "decks" && parts.length === 2) {
    return sendJson(res, 200, decks);
  }

  if (req.method === "GET" && parts[0] === "api" && parts[1] === "decks" && parts.length === 3) {
    const deck = decks.find((d) => d.id === parts[2]);
    if (!deck) {
      sendJson(res, 404, { error: "Deck not found" });
    }
    return sendJson(res, 200, { deck });
  }

  return sendJson(res, 404, { error: "Not found" });
});

server.listen(3001, () => console.log("broken/W01 on http://localhost:3001"));
