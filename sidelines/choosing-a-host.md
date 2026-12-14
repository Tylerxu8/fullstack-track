# Choosing a Host

*Goes with W07D3 and W07D5.*

Studydeck is a standard container that reads `PORT` and `DATABASE_URL`, logs to stdout, and handles
`SIGTERM`. Any host that runs containers can run it. Choosing is about trade-offs, not
compatibility.

**Prices, free tiers, and even whole services change.** One example: AWS App Runner was closed to new
customers on 2026-04-30 (AWS now recommends Amazon ECS Express Mode). Check each provider's current
pages before deciding, and write the date you checked in your runbook.

## Categories

| Category | Examples | You manage | Good for |
|---|---|---|---|
| App platforms (PaaS) | Render, Railway, Fly.io, Heroku | your app (and Dockerfile) | small teams, side projects, fast setup |
| Managed containers from a big cloud | Google Cloud Run, Azure Container Apps, Amazon ECS (Express Mode / Fargate) | app plus some cloud configuration | growing apps, wanting the big cloud's other services |
| Virtual machines | AWS EC2, DigitalOcean Droplets, Hetzner | everything: OS, Docker, TLS, updates | full control, lowest raw cost, learning ops |
| Kubernetes | EKS, GKE, AKS | a lot | many services, platform teams |
| Frontend / edge platforms | Vercel, Netlify, Cloudflare | functions, static sites | static frontends, serverless functions; less suited to a long-running Express server with a pool |

## Questions to ask

1. **Does it run my Dockerfile directly,** or need a different build format?
2. **Managed Postgres:** offered by the host, or a separate provider (Neon, Supabase, a cloud's
   managed database)? Same region? Backups, and how long are they kept?
3. **Free tier limits:** does the app sleep when idle (slow first request)? Does the free database
   expire? Monthly hour or bandwidth caps?
4. **Pre-deploy / release commands** for migrations, and on which plans?
5. **Health checks and zero-downtime deploys.**
6. **Logs:** how long are they kept, are they searchable, can they be exported?
7. **Regions** near your users.
8. **Custom domains and automatic TLS.**
9. **Scaling:** manual instance counts, autoscaling, scale to zero?
10. **Cost at your next step,** not just free: what does a small always-on instance plus a small
    database cost per month?
11. **Lock-in:** how much would moving cost? (With a plain container and Postgres, very little.)

## A sensible path

- **Learning and portfolio:** a PaaS free or hobby tier, with its managed Postgres or a free
  serverless Postgres provider.
- **Real users, small scale:** a paid PaaS tier or managed containers on a big cloud, managed
  Postgres with backups, and a custom domain.
- **Growth:** whatever the measurements say. Often the same platform with bigger instances for a
  long time (W10D3).

Whatever you choose, keep the app portable: configuration from the environment, logs to stdout,
migrations as a script, and nothing host-specific in the code.
