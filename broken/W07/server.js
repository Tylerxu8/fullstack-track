// broken/W07: a tiny health endpoint, containerized, with ONE planted bug.
import http from "node:http";

const PORT = Number(process.env.PORT ?? 3007);
// "Security hardening: only accept local connections."
const HOST = "127.0.0.1";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ ok: true, path: req.url }));
});

server.listen(PORT, HOST, () => {
  console.log(JSON.stringify({ level: "info", msg: "listening", host: HOST, port: PORT }));
});

process.on("SIGTERM", () => server.close(() => process.exit(0)));
