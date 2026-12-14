# Cheatsheet: React 19 + React Router

```jsx
function DeckList({ decks, onDelete }) {
  if (decks.length === 0) return <p>No decks yet.</p>;
  return (
    <ul>
      {decks.map((d) => (
        <li key={d.id}>
          <Link to={`/decks/${d.id}`}>{d.name}</Link>
          <button onClick={() => onDelete(d.id)} aria-label={`Delete ${d.name}`}>×</button>
        </li>
      ))}
    </ul>
  );
}
```

- **JSX:** `className`, `{expr}`, one root or `<>…</>`, escaped by default. `{n > 0 && …}`, not
  `{n && …}`.
- **State:** `const [x, setX] = useState(init)`. Replace, don't mutate. `setX((prev) => …)` when the
  new value depends on the old one. State is a snapshot per render.
- **Forms:** controlled inputs (`value` + `onChange`), `event.preventDefault()` on submit.
- **Effects:** for syncing with the outside (fetch, timers, listeners). Deps: none = every render,
  `[]` = mount, `[a]` = when a changes. Return a cleanup (abort, removeEventListener, close).
- **Rendering:** trigger → render (pure) → commit → effects. A state change re-renders that subtree.
  Keys define identity in lists.
- **Context:** `const Ctx = createContext(null)`; `<Ctx value={v}>`; a `useX()` hook that throws
  outside its provider.
- **Auth user:** `undefined` = loading, `null` = logged out, object = logged in.
- **Router (`react-router`):** `<BrowserRouter><Routes><Route path="/decks/:deckId" element={…}/>
  <Route path="*" element={<NotFound/>}/></Routes></BrowserRouter>`, `useParams`, `useNavigate`,
  `<Navigate to replace/>`, `<Link>`, `<NavLink>`, `useSearchParams`.
- **Lazy:** `const P = lazy(() => import("./P.tsx"))` inside `<Suspense fallback={…}>`.
- **Dev:** Vite, `/api` proxy to `:3000` (with `ws: true` for WebSockets), StrictMode double-runs
  effects.
