# Cheatsheet: The Event Loop

```
   ┌─> timers          (setTimeout, setInterval)
   │   pending callbacks
   │   poll            (I/O events; waits here when idle)
   │   check           (setImmediate)
   └── close callbacks
       ↑ after EVERY callback: drain microtasks
         (CommonJS: nextTick queue, then promises)
```

**Rules**

1. Synchronous code runs to completion first.
2. Microtasks drain completely after each callback.
3. **ES module top level:** promise callbacks run *before* `nextTick`. CommonJS: `nextTick` first.
4. Inside an I/O callback: `setImmediate` runs before `setTimeout(fn, 0)`.
5. At the main-module top level, `setTimeout(0)` vs. `setImmediate` order is not guaranteed.
6. `await` pauses only the current async function.

**Verified orderings (Node 26)**

| Code | Output |
|---|---|
| ESM: log 1; timeout; immediate; promise; nextTick; log 2 | `1 2 promise nextTick immediate timeout`* |
| CJS, same | `1 2 nextTick promise timeout immediate`* |
| Inside `readFile` callback: timeout, immediate, nextTick | `nextTick immediate timeout` |
| Final exam 1.4 | `A G E F D C B` |

\* The timeout/immediate order at top level can vary between runs (rule 5).

**Thread pool (4 threads by default; `UV_THREADPOOL_SIZE`):** fs, `dns.lookup`, scrypt/pbkdf2,
zlib. Network sockets use the OS and need no threads.

**Never block the loop:** no sync I/O in handlers, and no long CPU work on the main thread (use
worker threads or jobs). Measure with event-loop delay.
