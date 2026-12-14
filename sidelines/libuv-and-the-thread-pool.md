# libuv and the Thread Pool

*Goes with W02D3.*

"Node is single-threaded" is only half true. **Your JavaScript** runs on one thread. Underneath,
**libuv** (the C library that provides Node's event loop) uses the operating system and a small
**thread pool** to do I/O in parallel.

## Two ways libuv does async work

1. **OS-level async I/O** for network sockets. The OS notifies libuv when sockets are ready
   (epoll on Linux, kqueue on macOS, IOCP on Windows). No threads are needed, so one Node process
   can hold tens of thousands of connections.
2. **The thread pool** for work the OS can't do asynchronously in a portable way. A pool of worker
   threads (**4 by default**) runs it and posts results back to the loop.

## What runs on the thread pool

- Most `fs` operations (file reads and writes, `stat`, …).
- `dns.lookup()` (which `http.get("example.com")` uses), but not `dns.resolve*()`, which goes
  over the network.
- CPU-heavy `crypto`: `scrypt`, `pbkdf2`, `randomBytes` (async versions), and others.
- `zlib` compression (async versions).

## Why it matters

With 4 threads, the 5th concurrent `scrypt` call **waits** for a free thread. In W04D1, each login
costs about 70 ms of scrypt. Eight simultaneous logins take twice as long as four, and meanwhile
`fs` and `dns.lookup` calls queue behind them too. A burst of logins can slow file reads.

You can raise the size with the `UV_THREADPOOL_SIZE` environment variable (set before Node starts;
max 1024). More threads only help up to your CPU core count for CPU-bound work like hashing.

## Not the same as worker threads

`node:worker_threads` lets **your JavaScript** run on additional threads, each with its own event
loop and memory. Use it for CPU-heavy JavaScript (image processing, big computations) that would
otherwise block the loop (W06D5's slow route). The libuv pool is internal and runs C++ work only.

## The sync versions block

`fs.readFileSync`, `crypto.scryptSync`, and friends run **on the main thread** and block the event
loop. They're fine at startup and in scripts, and wrong in request handlers.
