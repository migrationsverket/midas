# 0008. Dependency Management for Consumers

**Date:** 2026-12-07
**Status:** Proposed

## Context

Midas is consumed by single page apps and by micro frontends (Module Federation) that put several apps on one page. Both need exactly one copy of the packages that hold module-level state or React context:

- **react-aria-components, react-aria, react-stately**: focus scopes and overlay stacks, `I18nProvider`, `RouterProvider`, the toast queue
- **lucide-react**: `LucideProvider`, which sets the size, stroke width, color and class of every icon below it
- **@midas-ds/components**: its own toast queue and providers, used by `@midas-ds/layout` and `@midas-ds/table-styles`

Up to v17 the packages declared these as `dependencies`, mostly pinned to one version:

| Package                  | Declared as                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `@midas-ds/components`   | `react-aria-components: 1.21.1`, `react-aria: 3.52.1`, `react-stately: 3.50.0`, `lucide-react: >=0.563.0 <2.0.0` |
| `@midas-ds/layout`       | `@midas-ds/components: 17.40.0`, `@react-aria/utils: 3.34.1`, `@react-stately/utils: 3.12.1`, ...                |
| `@midas-ds/table-styles` | `@midas-ds/components: 17.40.0`, `react-aria-components: 1.21.1`, ...                                            |

That causes duplicates in ordinary apps, not only in micro frontends:

- An app that uses `react-aria-components` directly at any other version gets a second copy. An `I18nProvider` or `RouterProvider` from the app's copy doesn't reach Midas. We worked around this by re-exporting React Aria primitives from Midas.
- `@midas-ds/layout` pinned `@midas-ds/components` exactly, so an app on a newer `@midas-ds/components` got two copies of Midas.
- `lucide-react` usually deduplicated thanks to the range, but nothing guaranteed it, so an app's `LucideProvider` couldn't be relied on to reach Midas' icons.
- `@react-aria/utils` and `@react-stately/utils` are the pre-monopackage packages. React Aria now ships as the `react-aria` and `react-stately` monopackages, so these pulled in extra, older code.

### How package managers resolve react-aria

`react-aria-components` depends on exact versions of `react-aria` and `react-stately` (1.23.0 → 3.54.0 and 3.52.0). We tried the three ways an app can install them, with npm 11 and a package that peers on all three:

| The app lists                                                           | Result                                         |
| ----------------------------------------------------------------------- | ---------------------------------------------- |
| Only `@midas-ds/components`                                             | One copy of each                               |
| `react-aria-components`, `react-aria` and `react-stately`, same release | One copy of each                               |
| `react-aria-components` at an older version, nothing else               | Two copies of `react-aria` and `react-stately` |

In the last case npm installs the newest `react-aria` for Midas' peer range, and nests the version `react-aria-components` pins below it.

## Decision

1. **Shared packages are peer dependencies.** `react`, `react-dom`, `react-aria-components`, `react-aria`, `react-stately`, `lucide-react`, and for `layout` and `table-styles` also `@midas-ds/components`. The app owns the single copy, and every Midas package resolves to it. npm 7+ and pnpm 8+ install missing peers automatically, so `npm install @midas-ds/components` still works on its own.
2. **Caret ranges, never exact pins.** The floor is the version we develop and test against (`^1.23.0`), or for `lucide-react` the first version with `LucideProvider` (`^1.1.0`). Stateless utilities (`clsx`, `@internationalized/string`, `@midas-ds/theme`) stay `dependencies`, but with caret ranges so they deduplicate.
3. **Only public React Aria entry points.** `@react-aria/utils` and `@react-stately/utils` are replaced with `react-aria/filterDOMProps` and `react-stately/useControlledState`.
4. **Recommend listing the React Aria trio together.** The docs tell apps to install `react-aria-components`, `react-aria` and `react-stately` from the same release (or none of them). In development, Midas warns when `react-aria-components` and Midas resolve to different copies of `react-aria` or `react-stately`. It compares functions that `react-aria-components` re-exports, so the check is exact and costs nothing in production.
5. **Midas icons set their own size.** Everything else (stroke width, class name, color) comes from the app's `LucideProvider`, so an app can restyle icons without changing component layout.
6. **Enforced by code.** `tools/dependency-policy` holds the rules and tests them against every published `package.json`. The Vite builds derive `external` from `package.json`, so declared and bundled dependencies can't drift apart.

### Alternatives considered

- **Peer only on `react-aria-components`.** This would remove the trio problem, because `react-aria-components` would bring matching `react-aria` and `react-stately`. But Midas needs `FocusScope`, `useFocusManager` and the toast hooks, which `react-aria-components` doesn't export. Importing undeclared packages breaks under pnpm and Yarn PnP.
- **Keep exact pins and bundle nothing.** This is the v17 situation, and the cause of the duplicates.
- **Bundle React Aria into Midas.** One copy per Midas package, never shared with the app. Context and focus management would break between Midas and anything else.

## Consequences

**Positive:**

- One copy of React Aria, Lucide and Midas per app, and per page with Module Federation
- An app's `LucideProvider`, `I18nProvider` and `RouterProvider` reach Midas components whatever they're imported from
- Apps decide when to update React Aria and Lucide, within the major Midas supports
- `@midas-ds/layout` and `@midas-ds/table-styles` work with any v18 `@midas-ds/components`, not one exact version

**Negative:**

- Breaking change: apps on older React Aria or `lucide-react` 0.x must update, and Yarn users must add the peers themselves
- Apps that list `react-aria-components` must keep `react-aria` and `react-stately` on the same release. The dev warning and a Dependabot/Renovate group make this easy, but it's one more thing to know
- Peer ranges promise compatibility with future minors that we haven't tested. React Aria follows semver within `1.x`/`3.x`, so we accept this, and raise the floor when we depend on something new

**Releases:**

`nx release` keeps a range like `^18.0.0` as it is while new versions match it (`preserveMatchingDependencyRanges`). A release outside the range, such as `@midas-ds/components` 19.0.0, fails until the peer range in `layout` and `table-styles` is updated, which is the reminder we want.
