# ESM vs. CommonJS

*Goes with W01D2.*

Node has two module systems. Studydeck uses **ES modules (ESM)**, the JavaScript standard. But
you'll meet **CommonJS (CJS)** constantly in older code, tutorials, and Stack Overflow answers.

## Side by side

| | CommonJS | ES modules |
|---|---|---|
| Import | `const fs = require("node:fs")` | `import fs from "node:fs"` |
| Export | `module.exports = { f }` | `export function f() {}` |
| Loading | synchronous, at the line it runs | resolved and linked before any code runs |
| Top-level `await` | no | yes |
| `__dirname`, `__filename` | yes | `import.meta.dirname`, `import.meta.filename` |
| File extensions in imports | optional | required (`./store.js`) |
| Strict mode | opt-in | always |
| Browsers | no | yes, natively |

## How Node decides which one a file is

1. `.mjs` is always ESM, and `.cjs` is always CommonJS.
2. `.js` (and `.ts`) follow the nearest `package.json`'s `"type"`: `"module"` means ESM, and
   `"commonjs"` or missing means CJS.
3. Recent Node versions also detect ESM syntax in ambiguous files, but don't rely on it. Set
   `"type"` explicitly.

## Why ESM loads differently

`import` statements are **static**: they must be at the top level, with string literals. So Node
(and bundlers like Vite) can read the whole import graph *before running anything*. That enables
tree-shaking (dropping unused exports from bundles), early errors for missing exports, and
top-level `await`. `require()` is just a function call, so it can appear anywhere, with computed
paths, and nothing is known until it runs.

For conditional or lazy loading in ESM, use dynamic `import()`, which returns a promise. That's
what `React.lazy` uses (W08D1).

## Interoperating

- **ESM importing CJS:** works. `module.exports` becomes the default export:
  `import pkg from "some-cjs-package"`. Named imports work when Node can statically detect them.
- **CJS requiring ESM:** modern Node supports `require()` of ES modules, as long as the module
  graph has no top-level `await`. Older Node versions needed `await import()`.

## One event-loop difference

At the top level of an ES module, a resolved promise's callback runs before a `process.nextTick`
callback. In CommonJS, `nextTick` runs first. The reason: ESM module evaluation is itself
asynchronous, so the top-level code is already inside a promise job when it runs. W02D3 shows the
experiment.
