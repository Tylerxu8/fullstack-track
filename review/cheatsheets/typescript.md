# Cheatsheet: TypeScript

```ts
interface Deck { id: string; name: string; cardCount?: number }
type Grade = "again" | "hard" | "good" | "easy";
export const GRADES = ["again", "hard", "good", "easy"] as const;
type Grade2 = (typeof GRADES)[number];

type Load<T> = { status: "loading" } | { status: "error"; error: Error } | { status: "ready"; data: T };

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

switch (grade) { /* every case */ default: { const x: never = grade; throw new Error(x); } }
```

- Narrowing: `typeof`, `in`, `===`, `instanceof`, discriminants, type guards (`v is T`).
- `unknown` at boundaries, never `any`. Avoid `as` and `!`, and justify each one that survives.
- Generics: `function f<T extends { id: string }>(x: T[]): T`. Utilities: `Partial`, `Pick`,
  `Omit`, `Record`, `ReturnType`, `Awaited`, `NonNullable`.
- Mapped types: `{ [K in keyof T]: … }`. Conditional types: `A extends B ? X : Y` (they distribute
  only over a bare type parameter).
- Express: `Request<{ id: string }>`; augment `req.user` with
  `declare global { namespace Express { interface Request { user?: User | null } } }`.
- `pool.query<Row>()` and `api<T>()` are assertions, not checks.
- Client imports server types with `import type` (erased, never bundled).

**Server tsconfig essentials:** `strict`, `noEmit`, `module: nodenext`,
`allowImportingTsExtensions`, `erasableSyntaxOnly`, `verbatimModuleSyntax`,
`noUncheckedIndexedAccess`. Node runs `.ts` directly; `tsc` only checks.
No `enum` and no parameter properties.

**Soundness holes:** `any`, `as`, `!`, generic assertions, unchecked indexing, hand-written `@types`.
