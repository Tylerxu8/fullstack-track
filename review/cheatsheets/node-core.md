# Cheatsheet: Node Core

**Runtime:** Node = V8 + libuv + core modules. `process.argv.slice(2)`, `process.env`,
`process.exitCode = 1`, `process.on("SIGTERM", …)`.

**Modules (ESM):** `import x from "node:fs/promises"`, explicit `.js`/`.ts` extensions,
`import.meta.dirname`, top-level `await`. CJS: `require`, `module.exports`, `__dirname`.

**package.json:** `"type": "module"`, `scripts`, `engines`. `^1.2.3` = <2.0.0, `~1.2.3` = <1.3.0.
`npm ci` in CI and Docker, and commit the lockfile.

**Useful flags:** `--env-file-if-exists=.env` · `--watch` · `--test` · `--test-concurrency=1` ·
`--experimental-test-coverage` · `--inspect` / `--inspect-brk` · `--cpu-prof`.

**fs:** `fs/promises` in servers. Atomic write = write temp file, then `rename`. Branch on
`err.code` (`ENOENT`, `EEXIST`, …).

**Errors:** throw `Error` (with `{ cause }` when wrapping). Custom `HttpError(status, message,
details)`. Unhandled rejection = crash. After an uncaught exception: log and exit.

**Buffers:** raw bytes. `Buffer.from(str, "utf8")`, `.toString("base64url")`, `Buffer.byteLength`,
`subarray` shares memory.

**Events:** `emit` is synchronous. An unhandled `"error"` throws. Remove listeners you add.

**Streams:** Readable, Writable, Duplex, Transform. `pipeline` from `node:stream/promises`.
`write()` → `false` means wait for `"drain"`. Default highWaterMark is 64 KiB (16 objects in object mode).

**child_process:** `execFile(cmd, args)` / `spawn` (no shell), `exec` only with trusted strings,
`fork` for Node workers.

**crypto:** `randomBytes`, `randomUUID`, `scrypt` (async, `maxmem`), `timingSafeEqual`,
`createHash("sha256")`.

**Testing:** `import { test, mock } from "node:test"`, `assert from "node:assert/strict"`,
`t.mock.timers.enable({ apis: ["Date"] })`, `mock.fn()`.

**perf:** `monitorEventLoopDelay` from `node:perf_hooks`.
