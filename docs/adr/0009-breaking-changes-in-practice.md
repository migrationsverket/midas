# 0009. Breaking changes in practice

**Date:** 2026-12-08
**Status:** Proposed

## Context

[ADR 0004](./0004-breaking-change-strategy.md) made future flags the way to ship breaking changes, signalled deprecations through JSDoc only, and asked us to revisit the strategy when planning v18.

v18 went differently from what 0004 describes:

- Only one change, the SearchField button, used a future flag. The rest were removals of APIs deprecated during v17, and a few changes that couldn't be flagged, such as peer dependencies ([ADR 0008](./0008-dependency-management.md)).
- The old Tag color names were deprecated in 17.42 and removed in 18.0, a much shorter window than usual. JSDoc only shows up where the value is written as a literal. Our own example apps passed the colors through a status map, and nothing warned them until the type check failed on the release branch.
- The breaking changes collected on `release/v18` while `main` kept releasing 17.x.
- Taking `@midas-ds/theme` to 4.0 failed the release dry run. With caret ranges, `nx release` refuses a version outside the range, as 0008 expects, but writing the new range (`^4.0.0`) before the release breaks the npm workspace, which still has 3.x.

This ADR keeps the parts of 0004 that worked and writes down what we actually do.

## Decision

### Deprecation before removal

1. **Nothing is removed in a major without a released deprecation.** The deprecation ships in a minor of the previous major, with `@deprecated` in the JSDoc naming the replacement and the version it's removed in. This is not negotiable, however small the change.
2. **Future flags stay the default for changed behavior.** When a default changes, rather than an API going away, we use a future flag as described in 0004.
3. **Development warnings are allowed, production warnings are not.** A deprecation may also `console.warn` when `process.env.NODE_ENV === 'development'`, once per value, naming the replacement. We add one when the deprecation window is short, or when the deprecated value is likely to arrive through a variable rather than a literal, so JSDoc wouldn't show it.

### The release branch

4. **Breaking changes collect on `release/vN`.** PRs into it are rebase-merged so every commit keeps its `BREAKING CHANGE` footer for Nx. The branch is merged into `main` with a merge commit when the major is released.
5. **`main` is synced into the release branch through CI.** The merge is pushed to a temporary branch with a draft PR against `release/vN`, and only pushed to the release branch once CI is green. A direct push to the release branch doesn't run CI.
6. **Every breaking PR updates the upgrade guide in the same PR,** and the tracking issue lists it. A breaking change without a guide entry isn't done.

### Internal majors

7. **When a Midas package crosses a major, its dependents widen their range in the same PR**, so it covers both majors, for example `"@midas-ds/theme": "^3.18.0 || ^4.0.0"`. The workspace resolves the old version until the release, and `nx release` accepts the new one. The old half of the range is removed after the release. This applies to peer ranges too, such as `@midas-ds/components` in `layout` and `table-styles` for v19.

## Consequences

**Positive:**

- The promise to consumers stays firm: nothing disappears without a deprecation they could have seen
- Short deprecation windows are possible when they're worth it, without removing things silently
- The release branch can be tested and reviewed like `main`, and the guide is never behind the code
- Internal majors release without manual fixes on release day

**Negative:**

- Development warnings are code that has to be written and removed again
- A wide range like `^3.18.0 || ^4.0.0` promises compatibility with both majors for a while, so the package has to actually work with both until the range is tightened
- Syncing through a temporary PR takes longer than a direct push
