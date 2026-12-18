## 1.0.3 (2026-12-18)

### 🧱 Updated Dependencies

- Updated theme to 4.1.0

## 1.0.2 (2026-12-17)

### 🧱 Updated Dependencies

- Updated theme to 4.0.1

## 1.0.1 (2026-12-15)

### 🩹 Fixes

- **components,datepicker-styles,select-styles,table-styles:** require theme 4 ([228bf3cec0c](https://github.com/migrationsverket/midas/commit/228bf3cec0c))

# 1.0.0 (2026-12-14)

### 🩹 Fixes

- **datepicker-styles:** name the story helper a fixture so the singleton check skips it ([e253de8c24d](https://github.com/migrationsverket/midas/commit/e253de8c24d))
- **datepicker-styles,select-styles:** range for theme ([4efeb76ce65](https://github.com/migrationsverket/midas/commit/4efeb76ce65))

### 🏭 Refactoring

- **datepicker-styles:** use size.control-md instead of the deprecated size.control-sm ([4ed7af63dbc](https://github.com/migrationsverket/midas/commit/4ed7af63dbc))

### 🔧 Maintenance

- ⚠️  **datepicker-styles,layout:** release as 1.0.0 ([fcc6655a2f0](https://github.com/migrationsverket/midas/commit/fcc6655a2f0))
- **components,datepicker-styles,select-styles,table-styles:** accept theme 4 alongside theme 3 ([a44d925ab73](https://github.com/migrationsverket/midas/commit/a44d925ab73))

### ⚠️  Breaking Changes

- **datepicker-styles,layout:** release as 1.0.0  ([fcc6655a2f0](https://github.com/migrationsverket/midas/commit/fcc6655a2f0))
  @midas-ds/layout and @midas-ds/datepicker-styles
  are released as 1.0.0. Their public API now follows semver, so
  future breaking changes bump the major version.

### 🧱 Updated Dependencies

- Updated theme to 4.0.0

## 0.3.9 (2026-12-08)

### 🧱 Updated Dependencies

- Updated theme to 3.18.0

## 0.3.8 (2026-11-09)

### 🩹 Fixes

- **test-browsers:** turn off the trace view under WebdriverIO ([f3dfebc7c37](https://github.com/migrationsverket/midas/commit/f3dfebc7c37))

## 0.3.7 (2026-11-09)

### 🔧 Maintenance

- **deps:** update vitest to v5 ([7841295f924](https://github.com/migrationsverket/midas/commit/7841295f924))
- **deps:** install typescript 7 alongside 6 and clean up tsconfigs ([70bf5240642](https://github.com/migrationsverket/midas/commit/70bf5240642))

### 🧪 Tests updated

- **datepicker-styles:** skip the arrow key focus ring test in WebKit ([37acce93d09](https://github.com/migrationsverket/midas/commit/37acce93d09))
- run the package tests nightly in real Chrome, Firefox and Edge ([#1421](https://github.com/migrationsverket/midas/pull/1421))
- **datepicker-styles:** skip the arrow key focus ring test in Firefox ([f82c3aeb003](https://github.com/migrationsverket/midas/commit/f82c3aeb003))
- run package tests in Firefox, WebKit and mobile emulation ([2616981547e](https://github.com/migrationsverket/midas/commit/2616981547e))

### 🧱 Updated Dependencies

- Updated theme to 3.17.9

## 0.3.6 (2026-10-13)

### 🚀 Features

- **visual-testing:** nx tool for visual test setup ([1775f05eaf7](https://github.com/migrationsverket/midas/commit/1775f05eaf7))

### 🧱 Updated Dependencies

- Updated theme to 3.17.8

## 0.3.5 (2026-10-09)

### 🚀 Features

- **components,layout,table-styles:** depend on lucide-react ([#1405](https://github.com/migrationsverket/midas/pull/1405))

### 🧱 Updated Dependencies

- Updated theme to 3.17.7

## 0.3.4 (2026-10-07)

### 🧱 Updated Dependencies

- Updated theme to 3.17.6

## 0.3.3 (2026-10-05)

### 🏭 Refactoring

- **visual-report:** make it an Nx project written in TypeScript ([3b6e535f8a7](https://github.com/migrationsverket/midas/commit/3b6e535f8a7))

### 🧱 Updated Dependencies

- Updated theme to 3.17.5

## 0.3.2 (2026-10-05)

### 🧱 Updated Dependencies

- Updated theme to 3.17.4

## 0.3.1 (2026-10-05)

### 🚀 Features

- **datepicker-styles:** add invalid state styling ([0f20ba55d15](https://github.com/migrationsverket/midas/commit/0f20ba55d15))

### 🩹 Fixes

- **datepicker-styles:** don't show the selection on days from adjacent months ([e5c6b17cf47](https://github.com/migrationsverket/midas/commit/e5c6b17cf47))
- **datepicker-styles:** fix keyboard cursor, disabled and read-only styling ([eb550f0f1b6](https://github.com/migrationsverket/midas/commit/eb550f0f1b6))

### 🧪 Tests updated

- update visual regression screenshots ([f0b5e66123c](https://github.com/migrationsverket/midas/commit/f0b5e66123c))
- update visual regression screenshots ([5abf440462a](https://github.com/migrationsverket/midas/commit/5abf440462a))

## 0.3.0 (2026-09-30)

### 🚀 Features

- ⚠️  **datepicker-styles:** support react-datepicker v8 and v9 ([f88b122c28b](https://github.com/migrationsverket/midas/commit/f88b122c28b))

### 🧪 Tests updated

- update visual regression screenshots ([34ca19a305e](https://github.com/migrationsverket/midas/commit/34ca19a305e))
- **datepicker-styles:** add test-util dependencies to avoid flaky tests ([9f89a95b472](https://github.com/migrationsverket/midas/commit/9f89a95b472))
- **datepicker-styles:** add stories, specs and visual regression setup ([bd23b8906c6](https://github.com/migrationsverket/midas/commit/bd23b8906c6))

### ⚠️  Breaking Changes

- **datepicker-styles:** support react-datepicker v8 and v9  ([f88b122c28b](https://github.com/migrationsverket/midas/commit/f88b122c28b))

## 0.2.80 (2026-09-29)

### 🧱 Updated Dependencies

- Updated theme to 3.17.3

## 0.2.79 (2026-09-28)

### 🔧 Maintenance

- **deps:** run npm update ([c349591751e](https://github.com/migrationsverket/midas/commit/c349591751e))
- **deps:** update vite related dependencies ([b484d858e76](https://github.com/migrationsverket/midas/commit/b484d858e76))

### 🧱 Updated Dependencies

- Updated theme to 3.17.2

## 0.2.78 (2026-09-18)

### 🔧 Maintenance

- **datepicker-styles:** configure @nx/dependency-checks ([aeae499ec0f](https://github.com/migrationsverket/midas/commit/aeae499ec0f))
- **datepicker-styles:** migrate to nx inferred tasks ([39158d91249](https://github.com/migrationsverket/midas/commit/39158d91249))
- **vite:** migrate off deprecated Nx vite plugins ([0c1d3e92996](https://github.com/migrationsverket/midas/commit/0c1d3e92996))
- **deps:** update nx to latest ([9876a06b4cf](https://github.com/migrationsverket/midas/commit/9876a06b4cf))

### 🧱 Updated Dependencies

- Updated theme to 3.17.1

## 0.2.77 (2026-08-28)

### 🧱 Updated Dependencies

- Updated theme to 3.17.0

## 0.2.76 (2026-08-27)

### 🧱 Updated Dependencies

- Updated theme to 3.16.0

## 0.2.75 (2026-08-13)

### 🧱 Updated Dependencies

- Updated theme to 3.15.5

## 0.2.74 (2026-07-08)

### 🧱 Updated Dependencies

- Updated theme to 3.15.4

## 0.2.73 (2026-07-06)

### 🧱 Updated Dependencies

- Updated theme to 3.15.3

## 0.2.72 (2026-07-02)

### 🔧 Maintenance

- **workspace:** migrate Nx to 23.0.1 ([82bdb31fc57](https://github.com/migrationsverket/midas/commit/82bdb31fc57))

### 🧱 Updated Dependencies

- Updated theme to 3.15.2

## 0.2.71 (2026-06-11)

### 🧱 Updated Dependencies

- Updated theme to 3.15.1

## 0.2.70 (2026-06-10)

### 🧱 Updated Dependencies

- Updated theme to 3.15.0

## 0.2.69 (2026-06-01)

### 🧱 Updated Dependencies

- Updated theme to 3.14.9

## 0.2.68 (2026-05-21)

### 🧱 Updated Dependencies

- Updated theme to 3.14.8

## 0.2.67 (2026-05-12)

### 🧱 Updated Dependencies

- Updated theme to 3.14.7

## 0.2.66 (2026-05-11)

### 🧱 Updated Dependencies

- Updated theme to 3.14.6

## 0.2.65 (2026-05-11)

### 🧱 Updated Dependencies

- Updated theme to 3.14.5

## 0.2.64 (2026-05-08)

### 🧱 Updated Dependencies

- Updated theme to 3.14.4

## 0.2.63 (2026-05-08)

### 🧱 Updated Dependencies

- Updated theme to 3.14.3

## 0.2.62 (2026-04-28)

### 🧱 Updated Dependencies

- Updated theme to 3.14.2

## 0.2.61 (2026-04-22)

### 🧱 Updated Dependencies

- Updated theme to 3.14.1

## 0.2.60 (2026-04-22)

This was a version bump only for datepicker-styles to align it with other projects, there were no code changes.

## 0.2.59 (2026-04-20)

### 🧱 Updated Dependencies

- Updated theme to 3.14.0

## 0.2.58 (2026-04-16)

### 🧱 Updated Dependencies

- Updated theme to 3.13.1

## 0.2.57 (2026-04-15)

### 🧱 Updated Dependencies

- Updated theme to 3.13.0

## 0.2.56 (2026-04-14)

### 🧱 Updated Dependencies

- Updated theme to 3.12.22

## 0.2.55 (2026-04-13)

### 🧱 Updated Dependencies

- Updated theme to 3.12.21

## 0.2.54 (2026-04-09)

### 🧱 Updated Dependencies

- Updated theme to 3.12.20

## 0.2.53 (2026-04-07)

### 🧱 Updated Dependencies

- Updated theme to 3.12.19

## 0.2.52 (2026-04-07)

### 🧱 Updated Dependencies

- Updated theme to 3.12.18

## 0.2.51 (2026-04-02)

### 🧱 Updated Dependencies

- Updated theme to 3.12.17

## 0.2.50 (2026-03-30)

### 🧱 Updated Dependencies

- Updated theme to 3.12.16

## 0.2.49 (2026-03-27)

### 🩹 Fixes

- **components,table-styles,datepicker-styles,select-styles:** add user-select and touch-action to non-RAC interactive elements ([248294fd3e](https://github.com/migrationsverket/midas/commit/248294fd3e))

## 0.2.48 (2026-03-26)

### 🧱 Updated Dependencies

- Updated theme to 3.12.15

## 0.2.47 (2026-03-26)

### 🧱 Updated Dependencies

- Updated theme to 3.12.14

## 0.2.46 (2026-03-18)

### 🧱 Updated Dependencies

- Updated theme to 3.12.13

## 0.2.45 (2026-03-17)

This was a version bump only for datepicker-styles to align it with other projects, there were no code changes.

## 0.2.44 (2026-03-16)

### 🧱 Updated Dependencies

- Updated theme to 3.12.12

## 0.2.43 (2026-03-12)

### 🧱 Updated Dependencies

- Updated theme to 3.12.11

## 0.2.42 (2026-03-11)

### 🧱 Updated Dependencies

- Updated theme to 3.12.10

## 0.2.41 (2026-03-11)

### 🧱 Updated Dependencies

- Updated theme to 3.12.9

## 0.2.40 (2026-03-10)

### 🧱 Updated Dependencies

- Updated theme to 3.12.8

## 0.2.39 (2026-03-09)

### 🧱 Updated Dependencies

- Updated theme to 3.12.7

## 0.2.38 (2026-03-09)

### 🧱 Updated Dependencies

- Updated theme to 3.12.6

## 0.2.37 (2026-03-09)

This was a version bump only for datepicker-styles to align it with other projects, there were no code changes.

## 0.2.36 (2026-03-06)

### 🧱 Updated Dependencies

- Updated theme to 3.12.5

## 0.2.35 (2026-03-06)

### 🧱 Updated Dependencies

- Updated theme to 3.12.4

## 0.2.34 (2026-03-02)

### 🧱 Updated Dependencies

- Updated theme to 3.12.3

## 0.2.33 (2026-02-26)

### 🧱 Updated Dependencies

- Updated theme to 3.12.2

## 0.2.32 (2026-02-26)

### 🧱 Updated Dependencies

- Updated theme to 3.12.1

## 0.2.31 (2026-02-24)

### 🚀 Features

- **components,theme:** migrate CSS from --midas-spacing-*/size-[0-9]* to --midas-space-*/size-* ([d770ac0e26](https://github.com/migrationsverket/midas/commit/d770ac0e26))

### 🔧 Maintenance

- **theme:** rename size token control-sm to control-md ([d7c0784e95](https://github.com/migrationsverket/midas/commit/d7c0784e95))

### 🧱 Updated Dependencies

- Updated theme to 3.12.0

## 0.2.30 (2026-02-23)

### 🧱 Updated Dependencies

- Updated theme to 3.11.2

## 0.2.29 (2026-02-23)

### 🧱 Updated Dependencies

- Updated theme to 3.11.1

## 0.2.28 (2026-02-18)

### 🧱 Updated Dependencies

- Updated theme to 3.11.0

## 0.2.27 (2026-02-16)

### 🧱 Updated Dependencies

- Updated theme to 3.10.8

## 0.2.26 (2026-02-16)

### 🧱 Updated Dependencies

- Updated theme to 3.10.7

## 0.2.25 (2026-02-05)

### 🧱 Updated Dependencies

- Updated theme to 3.10.6

## 0.2.24 (2026-02-05)

### 🧱 Updated Dependencies

- Updated theme to 3.10.5

## 0.2.23 (2026-02-04)

### 🧱 Updated Dependencies

- Updated theme to 3.10.4

## 0.2.22 (2026-02-02)

### 🧱 Updated Dependencies

- Updated theme to 3.10.3

## 0.2.21 (2026-01-30)

### 🧱 Updated Dependencies

- Updated theme to 3.10.2

## 0.2.20 (2026-01-30)

### 🧱 Updated Dependencies

- Updated theme to 3.10.1

## 0.2.19 (2026-01-28)

### 🧱 Updated Dependencies

- Updated theme to 3.10.0

## 0.2.18 (2026-01-28)

### 🧱 Updated Dependencies

- Updated theme to 3.9.6

## 0.2.17 (2026-01-23)

### 🧪 Tests updated

- replace jest with vitest ([6d8ca7deb3](https://github.com/migrationsverket/midas/commit/6d8ca7deb3))

### 🧱 Updated Dependencies

- Updated theme to 3.9.5

## 0.2.16 (2026-01-14)

### 🧱 Updated Dependencies

- Updated theme to 3.9.4

## 0.2.15 (2026-01-09)

### 🧱 Updated Dependencies

- Updated theme to 3.9.3

## 0.2.14 (2026-01-09)

### 🧱 Updated Dependencies

- Updated theme to 3.9.2

## 0.2.13 (2025-12-19)

### 🧱 Updated Dependencies

- Updated theme to 3.9.1

## 0.2.12 (2025-12-18)

### 🧱 Updated Dependencies

- Updated theme to 3.9.0

## 0.2.11 (2025-12-12)

### 🧱 Updated Dependencies

- Updated theme to 3.8.1

## 0.2.10 (2025-12-08)

### 🧱 Updated Dependencies

- Updated theme to 3.8.0

## 0.2.9 (2025-12-08)

### 🧱 Updated Dependencies

- Updated theme to 3.7.1

## 0.2.8 (2025-12-05)

### 🧱 Updated Dependencies

- Updated theme to 3.7.0

## 0.2.7 (2025-12-05)

### 🧱 Updated Dependencies

- Updated theme to 3.6.1

## 0.2.6 (2025-12-04)

### 🧱 Updated Dependencies

- Updated theme to 3.6.0

## 0.2.5 (2025-12-01)

### 🧱 Updated Dependencies

- Updated theme to 3.5.0

## 0.2.4 (2025-11-18)

### 🧱 Updated Dependencies

- Updated theme to 3.4.1

## 0.2.3 (2025-11-17)

### 🧱 Updated Dependencies

- Updated theme to 3.4.0

## 0.2.2 (2025-11-14)

### 🧱 Updated Dependencies

- Updated theme to 3.3.0

## 0.2.1 (2025-11-07)

### 🧱 Updated Dependencies

- Updated theme to 3.2.0

## 0.2.0 (2025-10-27)

### 🚀 Features

- **date-picker:** add forced colors support ([bf2843c952](https://github.com/migrationsverket/midas/commit/bf2843c952))
- **date-picker:** add medium size ([d713916d3d](https://github.com/migrationsverket/midas/commit/d713916d3d))
- **date-picker:** hide days outside of month ([b0baef9b54](https://github.com/migrationsverket/midas/commit/b0baef9b54))
- **date-picker:** add hover states ([07292399fc](https://github.com/migrationsverket/midas/commit/07292399fc))
- **datepicker-styles:** set correct styles for next-prev arrows, add docs ([36119dfcb2](https://github.com/migrationsverket/midas/commit/36119dfcb2))
- **datepicker-styles:** align more styles with midas-datepicker ([6d83b05d58](https://github.com/migrationsverket/midas/commit/6d83b05d58))

### 🔙 Rollback changes

- revert: Revert "feat(date-picker): hide days outside of month" ([deaf763a30](https://github.com/migrationsverket/midas/commit/deaf763a30))

### 🧱 Updated Dependencies

- Updated theme to 3.1.1

## 0.1.2 (2025-10-10)

### 🧱 Updated Dependencies

- Updated theme to 3.1.0

## 0.1.1 (2025-09-26)

### 🧱 Updated Dependencies

- Updated theme to 3.0.1

## 0.1.0 (2025-09-26)

### 🚀 Features

- **datepicker-styles:** add package datepicker-styles ([ddccd506bf](https://github.com/migrationsverket/midas/commit/ddccd506bf))

### 🧪 Tests updated

- **integration:** setup verdaccio ([2ad7589f12](https://github.com/migrationsverket/midas/commit/2ad7589f12))
