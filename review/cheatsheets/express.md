# Cheatsheet: Express 5

```js
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use(requestId, logger, securityHeaders);
app.use("/api/auth", authRouter);
app.use("/api/decks", requireUser, decksRouter);
app.use("/api", (req, res) => { throw new HttpError(404, "Not found"); });
app.use(express.static(dist, { index: false, maxAge: "1y", immutable: true }));
app.get("/{*splat}", (req, res) => res.sendFile(indexHtml));   // SPA fallback, after the API
app.use(errorHandler);                                          // 4 args, LAST
```

- Middleware `(req, res, next)` runs in registration order: respond **or** call `next()`.
- `req.params`, `req.query`, `req.body` (`any`, so validate it), `req.ip` (needs `trust proxy`
  behind a proxy).
- `res.status(201).location(url).json(x)`, `res.sendStatus(204)`, `res.set(h, v)`.
- **Async errors:** Express 5 forwards rejected promises to the error handler.
- Routers: `const r = express.Router({ mergeParams: true })`.
- Error handler: map `HttpError` → its status; anything else → log with requestId, respond 500
  with a generic message.
- Express 5 path syntax: `/{*splat}` for "everything" (not `*`).
- Testing: `createApp({ store, log })` + `app.listen(0)` + `fetch`.

**Layers:** routes (HTTP) → validation/domain (pure) → store (SQL). The store never knows HTTP.
