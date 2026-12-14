# npm and Semantic Versioning

*Goes with W01D1.*

## Semver

Packages version themselves as **MAJOR.MINOR.PATCH**:

- **PATCH** (1.4.**2** → 1.4.**3**): bug fixes only.
- **MINOR** (1.**4**.3 → 1.**5**.0): new features, backward compatible.
- **MAJOR** (**1**.5.0 → **2**.0.0): breaking changes.

Versions below 1.0.0 are "initial development": anything may change at any time, and by
convention the *minor* number acts as the major one.

## Ranges in package.json

| Range | Means | Allows |
|---|---|---|
| `^1.4.2` (npm's default) | compatible with 1.4.2 | `>=1.4.2 <2.0.0` |
| `~1.4.2` | approximately | `>=1.4.2 <1.5.0` |
| `1.4.2` | exactly | only 1.4.2 |
| `^0.4.2` | caret below 1.0 | `>=0.4.2 <0.5.0` |
| `*` or `latest` | anything | don't |

Semver is a **promise made by humans**, and humans break it. That's why the lockfile exists.

## The lockfile

`package-lock.json` records the **exact** version (and integrity hash) of every package in the
tree, including dependencies of dependencies. Commit it.

- `npm install` resolves ranges and may update the lockfile. Use it while developing.
- `npm ci` installs exactly what the lockfile says, deletes `node_modules` first, and fails if
  `package.json` and the lockfile disagree. Use it in CI and Docker (W07).

## dependencies vs. devDependencies

`dependencies` are needed at runtime (express, pg). `devDependencies` are needed only to develop,
test, or build (typescript, vite, @types/*). `npm ci --omit=dev` skips the latter in production
images.

## Updating

- `npm outdated` lists what's behind.
- `npm update` moves within your ranges. Major upgrades are deliberate: read the changelog, update
  one package at a time, and run the tests.

## Supply-chain hygiene

Every dependency is code you run with your app's permissions. Some habits:

- Prefer fewer, well-maintained packages. Before adding one, check its maintenance, downloads, and
  whether a few lines of your own code would do.
- `npm audit` reports known vulnerabilities. CI fails on high severity (W07D4).
- Beware of **typosquatting**: `expresss` is not `express`. Copy install commands from official docs.
- Install scripts (`postinstall`) run arbitrary code. `npm ci --ignore-scripts` is an option where
  you can afford it.
- The lockfile's integrity hashes mean a tampered package with the same version fails to install.
