# TypeScript Generics

*Goes with W06D4.*

## The idea

A **generic** is a type with a parameter, filled in where it's used. You've used many:
`Array<Card>`, `Promise<Deck>`, `Map<string, Set<WebSocket>>`, `useState<Deck[] | null>`.

Writing your own:

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const c = first(cards);        // T inferred as Card, so c: Card | undefined
const n = first([1, 2, 3]);    // number | undefined
```

Without generics you'd choose between `any` (losing the type) and writing `firstCard`, `firstDeck`, …
Generics keep the relationship: **the output type depends on the input type**.

## Constraints

`extends` limits what `T` can be, so you can use its properties:

```ts
function byId<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
```

`keyof` and indexed access let you relate keys and values:

```ts
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
pluck(decks, "name");     // string[]
pluck(decks, "nmae");     // ❌ error: not a key of Deck
```

## Generic types and defaults

```ts
type ApiResult<T, E = Error> =
  | { ok: true; data: T }
  | { ok: false; error: E };

interface Page<T> { items: T[]; nextCursor: string | null }   // W08D1's pagination
```

## Built-in utility types

| Type | Gives | Example |
|---|---|---|
| `Partial<T>` | all properties optional | a PATCH body |
| `Required<T>` | all required | |
| `Pick<T, K>` | only keys K | `Pick<Deck, "id" \| "name">` |
| `Omit<T, K>` | all but K | `Omit<Card, "id" \| "createdAt">` for create input |
| `Record<K, V>` | object with keys K, values V | `Record<Grade, number>` |
| `Readonly<T>` | all readonly | |
| `ReturnType<F>` | a function's return type | `ReturnType<typeof createLogger>` (W07D1) |
| `Awaited<T>` | unwraps promises | `Awaited<ReturnType<typeof listDecks>>` |
| `NonNullable<T>` | removes null and undefined | |

## Mapped and conditional types

These are how the utilities are built. W06D4's `Serialized<T>` combined them:

```ts
type Serialized<T> = { [K in keyof T]: T[K] extends Date ? string : T[K] };
```

A **mapped type** (`[K in keyof T]`) builds an object type key by key. A **conditional type**
(`A extends B ? X : Y`) chooses a type.

One subtlety, which W06D4's homework B1 tests: conditional types **distribute over unions** only
when the checked type is a bare type parameter. `T[K] extends Date` isn't one, so a property of type
`Date | null` doesn't match and stays `Date | null`. A helper fixes it:

```ts
type SerializeValue<V> = V extends Date ? string : V;          // V is a bare parameter, so it distributes
type Serialized<T> = { [K in keyof T]: SerializeValue<T[K]> };  // Date | null becomes string | null
```

## Generics are assertions at boundaries

`pool.query<Deck>()` and `api<Deck[]>()` are generics where *you* choose `T`, and nothing checks the
choice at runtime (W06D3). Generic functions that **infer** `T` from their arguments are safe.
Generic functions where the **caller asserts** `T` are casts in disguise.

## Don't over-generify

If a type parameter is used only once, it isn't relating anything, so you probably don't need it.
`function log<T>(x: T): void` is just `function log(x: unknown): void`.
