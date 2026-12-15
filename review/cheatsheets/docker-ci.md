# Cheatsheet: Docker, CI, and Deploy

```dockerfile
FROM node:26-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
FROM node:26-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
USER node
CMD ["node", "src/server.ts"]
```

- Least-changing first (lockfile → `npm ci` → source) for caching. Multi-stage to keep build tools
  out. `.dockerignore`: `node_modules`, `.env`, `.git`, `dist`. Never put secrets in layers.
- `docker build -t app .` · `docker run --rm -p 3000:3000 -e DATABASE_URL=… app` ·
  `docker compose up --build -d` · `docker compose logs -f app` · `docker compose down`.
- Listen on `0.0.0.0`. In a container, `localhost` is the container itself. In Compose, use service
  names as hosts.

**GitHub Actions**

```yaml
on: { push: { branches: [main] }, pull_request: {} }
jobs:
  test:
    runs-on: ubuntu-latest
    strategy: { matrix: { node: [24, 26] } }
    services:
      postgres: { image: "postgres:18", env: {…}, ports: ["5432:5432"], options: "--health-cmd …" }
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: "${{ matrix.node }}", cache: npm }
      - run: npm ci && npm run typecheck && npm test   # TEST_DATABASE_URL in env; tests migrate
```

Make checks **required** via branch protection. Secrets live in `${{ secrets.X }}`, and fork PRs don't
get them.

**Deploy (PaaS):** Dockerfile runtime · env vars (`DATABASE_URL` internal, `APP_ORIGINS`,
`NODE_ENV`) · `PORT` from the platform · health check `/api/health` · migrations as a release step ·
smoke test · roll back first, revert second · migrations expand then contract.

**Production app:** config validated at startup · static client + SPA fallback · CSP `'self'` for
HTML · `trust proxy` · JSON logs with request id · `/api/health` + `/api/ready` · graceful shutdown
with a deadline.
