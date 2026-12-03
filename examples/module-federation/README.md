# Module Federation + React Router + @midas-ds

A host and two micro frontends with [`@module-federation/vite`](https://module-federation.io/guide/basic/vite.html) and React Router, set up as the [micro frontends guide](https://designsystem.migrationsverket.se/dev/micro-frontends/) describes.

| App       | Port | Mounted on   | Exposes           |
| --------- | ---- | ------------ | ----------------- |
| `host`    | 5000 | `/`          |                   |
| `cases`   | 5001 | `/arenden`   | `./menu`, `./App` |
| `reports` | 5002 | `/statistik` | `./menu`, `./App` |

## How it fits together

**The host** owns the page: `default.css`, the `@midas-ds/layout` shell, the router, `I18nProvider` and `GlobalToastRegion`. It decides where each micro frontend is mounted (`host/src/mfes.ts`).

**Each micro frontend** owns its menu and its pages:

- `./menu` is a section title and menu items, with paths relative to wherever it's mounted (`cases/src/menu.tsx`). The host loads every menu on startup and renders them as sections in its sidebar.
- `./App` is the micro frontend's `<Routes>`. The host renders it on `<basePath>/*` and passes it `basePath`.

The contract between them is `mfe.ts`.

**Links inside a micro frontend** are relative to its own root, so it works wherever it's mounted:

- React Router's own `<Routes>`, `useNavigate()` and `<Link>` are relative already.
- Midas components that take an `href`, like `Link`, `LinkButton` and table rows, go through `MfeRouterProvider`. It maps `href="nytt"` to `<basePath>/nytt` and `href="."` to the micro frontend's start page.

**If a micro frontend is down**, the host leaves out its menu and routes and keeps working.

**Shared as singletons** (`shared.ts`): React, React Router, `@midas-ds/components`, `@midas-ds/layout`, `react-aria-components`, `react-aria` and `react-stately`. React Router has to be shared, or the micro frontends' routes don't run inside the host's router.

## Run

```bash
npm install
npm start               # builds all three apps, then serves them
```

Open http://localhost:5000. Try:

- **Ärenden → Nytt ärende:** the date field follows the host's locale (`ÅÅÅÅ-MM-DD`). Submitting shows a toast in the host's toast region and navigates back to the list.
- **A row in the case list:** opens the case, client side, via a relative `href`.
- **Stop one micro frontend** and reload: its section disappears and the rest keeps working.

Each micro frontend also runs on its own, with its own router and providers (`standalone.tsx`): http://localhost:5001 and http://localhost:5002.

To see what breaks when Midas isn't shared:

```bash
npm run start:without-midas
```

Routing still works, but each micro frontend runs its own copy of Midas: its date fields use the browser's language, its toasts never show, and in development builds Midas warns in the console that several copies are running.
