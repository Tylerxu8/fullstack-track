# The Rules of Hooks

*Goes with W05D2–W05D3.*

## The two rules

1. **Call hooks only at the top level** of a component or custom hook: not inside conditions,
   loops, nested functions, or after an early `return`.
2. **Call hooks only from React function components or custom hooks** (functions whose names start
   with `use`), not from ordinary functions or event handlers.

## Why: hooks are identified by call order

React doesn't know your state variables by name. It keeps a list of hook slots per component
instance, and matches each `useState` call to a slot **by its position in the call order**:

```jsx
function Review() {
  const [index, setIndex] = useState(0);       // slot 0
  const [flipped, setFlipped] = useState(false); // slot 1
  useEffect(() => { … }, [index]);             // slot 2
}
```

If a hook is called conditionally, the order changes between renders:

```jsx
if (cards.length > 0) {
  const [index, setIndex] = useState(0);       // slot 0 on some renders, missing on others
}
const [flipped, setFlipped] = useState(false); // slot 0 or slot 1?
```

On a render where the condition flips, `flipped` reads the slot that belonged to `index`. React
detects many of these and throws, but the fix is always the same: call the hook unconditionally,
and put the condition *inside* it, or in the JSX.

## The dependency array

`useEffect(fn, deps)`, `useMemo`, and `useCallback` take a list of the values they use from the
component scope:

- **No array:** run after every render (W05D2's infinite fetch loop, broken/W05).
- **`[]`:** run once after mount (and clean up on unmount).
- **`[a, b]`:** run after mount and whenever `a` or `b` changed (compared with `Object.is`).

The rule: **include every value from the component scope that the effect reads.** Leaving one out
gives you a *stale closure*: the effect keeps seeing the value from the render it was created in.

Objects and functions created during render are new on every render, so as dependencies they make
the effect run every time. Fixes, in order of preference: move the object or function *inside* the
effect, depend on its primitive fields (`deck.id` rather than `deck`), or stabilize it with
`useMemo`/`useCallback`.

## Lint it

`eslint-plugin-react-hooks` (and oxlint's equivalents, `react/rules-of-hooks` and
`react/exhaustive-deps`) enforces both rules and checks dependency arrays. The Vite template's
`.oxlintrc.json` turns on only `rules-of-hooks`, so add `"react/exhaustive-deps": "warn"` yourself. Treat its warnings as errors. It's almost always right, and
when it isn't, the code usually needs restructuring rather than an exception.

## You might not need an effect

Effects are for synchronizing with things **outside** React: the network, timers, subscriptions,
the DOM. Common misuse:

- Computing derived values (`fullName` from `first` and `last`). Compute during render instead.
- Resetting state when a prop changes. Give the component a `key` instead.
- Responding to a user event. Do it in the event handler.

## React Compiler

React Compiler, stable since late 2025, automatically memoizes components and values at build time,
which removes most manual `useMemo` and `useCallback`. It relies on your code following the rules of
hooks, which is one more reason to follow them.
