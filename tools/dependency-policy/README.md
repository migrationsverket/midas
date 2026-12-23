# dependency-policy

How the published `@midas-ds/*` packages declare their dependencies, as code.
See [ADR 0008](../../docs/adr/0008-dependency-management.md) for the reasoning.

- `src/policy.ts`: the rules. Packages that must exist once per page
  (`SINGLETONS`: React, the react-aria family, lucide-react,
  `@midas-ds/components`) are `peerDependencies`. Nothing is pinned to an
  exact version.
- `src/externals.ts`: builds each package's Rolldown `external` from its
  `package.json`, so what's declared and what's bundled can't drift apart.
  `noBundledDependencies` fails the build if code from outside the package
  would be bundled anyway. The Vite configs import them from
  `@midas-ds/dependency-policy/externals`.
- `src/policy.spec.ts`: tests the rules and runs them against every
  `packages/*/package.json`. The manifests and the lockfile are inputs of the
  test target, so `nx affected -t test` runs it whenever one of them changes.

```bash
npx nx test dependency-policy
```
