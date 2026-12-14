# Certification Map

No exam is targeted yet. This file maps exam objectives to lectures, so that when you pick one,
you can see what's covered and what to add (W10D4 §2 explains how).

## OpenJS Node.js Application Developer (JSNAD): retired

JSNAD was the course's original target. The Linux Foundation retired it on **2025-09-30**, so it
can no longer be taken. Its domains are still a good checklist of core Node knowledge, and the
course teaches all of them. Weights are as published before retirement.

| Domain | Weight | Where it's taught | Coverage |
|---|---|---|---|
| Buffer and Streams | 11% | W02D4, `sidelines/backpressure.md` | full |
| Control Flow | 12% | W02D3, W02D5 | full |
| Child Processes | 8% | W02D5 | full (`execFile`, `spawn`, `exec`, `fork`) |
| Diagnostics | 6% | W06D5 | full (inspector, CPU profiles, heap snapshots) |
| Error Handling | 8% | W01D5, W02D1, W02D2 | full |
| Node.js CLI | 4% | W01D1, W01D5, W06D5 | full (`--env-file`, `--watch`, `--test`, `--inspect`) |
| Events | 11% | W02D4, W09D4 | full |
| File System | 8% | W01D2, W02D4 | full |
| JavaScript Prerequisites | 7% | throughout | partial: closures, async, and classes are used everywhere, but prototypes and `this` binding aren't taught as topics |
| Module System | 7% | W01D2, `sidelines/esm-vs-commonjs.md` | full |
| Process/Operating System | 6% | W01D1, W01D5, W07D1 | partial: `process` in depth; `node:os` only lightly |
| Package.json | 6% | W01D1, `sidelines/npm-and-semver.md` | full |
| Unit Testing | 6% | W01D5, W02D5, W08D2 | full (`node:test`, `assert/strict`, mocks, timers, coverage) |

## Candidates to map next

When you choose, add a table like the one above, using the exam's **current official** guide
(check the date: certifications change and get retired, as JSNAD was):

- **AWS Certified Developer – Associate:** strongest overlap with W07 (containers, CI/CD, config,
  secrets), W03–W04 (data, security), and the optional weeks. Gaps: AWS-specific services (IAM,
  Lambda, DynamoDB, API Gateway, SQS).
- **CKAD (Kubernetes):** builds on W07D2. Gaps: Kubernetes objects and kubectl, practiced hands-on.
- **MongoDB developer certification:** builds on W09D1. Gaps: deeper aggregation, schema patterns.
