# Backpressure

*Goes with W02D4.*

## The problem

A fast producer feeding a slow consumer: reading a file from SSD (fast) and sending it to a user
on a phone connection (slow). Without coordination, everything the consumer can't take yet piles up
in memory. With a big file or many users, the process runs out of memory.

**Backpressure** is the consumer telling the producer "slow down."

## How Node streams signal it

Every writable stream has a buffer with a **highWaterMark** (64 KiB by default for byte streams in
current Node; it was 16 KiB in older versions; 16 objects in object mode).

- `writable.write(chunk)` returns **`false`** when the buffer is at or over the mark. That's the
  signal: stop writing.
- The writable emits **`'drain'`** when it has emptied enough to take more.

The correct manual loop:

```js
async function writeAll(writable, chunks) {
  for (const chunk of chunks) {
    if (!writable.write(chunk)) {
      await new Promise((resolve) => writable.once("drain", resolve));
    }
  }
  writable.end();
}
```

Ignoring the return value is the classic bug. Every `write` "succeeds," and memory grows without
bound.

## Let pipeline do it

`stream.pipeline` (or `node:stream/promises`) connects streams and handles backpressure for you:
the readable is paused while the writable is full and resumed on `drain`. It also forwards errors
and destroys every stream if any one fails, so there are no leaked file handles.

```js
import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { createGzip } from "node:zlib";

await pipeline(createReadStream("export.csv"), createGzip(), createWriteStream("export.csv.gz"));
```

Avoid the older `.pipe()` for anything important: it handles backpressure but not errors or cleanup.

## Async iteration

`for await (const chunk of readable)` also respects backpressure: the next chunk is only read when
your loop body finishes. Combined with `await` on writes, it's a readable way to transform streams.

## In HTTP

`res` in an HTTP handler is a writable stream. Streaming a large CSV export with `pipeline(source,
res)` keeps memory flat no matter how slow the client is. Building the whole string and calling
`res.end(bigString)` doesn't.
