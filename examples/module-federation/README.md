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

- `./menu` exports a `useMenu` hook that returns a section title and menu items, with paths relative to wherever it's mounted. The host loads every menu module on startup and calls each `useMenu` in its sidebar. A hook rather than plain data, so the menu can change: see [Menu badges from Redux](#menu-badges-from-redux).
- `./App` is the micro frontend's `<Routes>`. The host renders it on `<basePath>/*` and passes it `basePath`.

The contract between them is `mfe.ts`.

**Links inside a micro frontend** are relative to its own root, so it works wherever it's mounted:

- React Router's own `<Routes>`, `useNavigate()` and `<Link>` are relative already.
- Midas components that take an `href`, like `Link`, `LinkButton` and table rows, go through `MfeRouterProvider`. It maps `href="nytt"` to `<basePath>/nytt` and `href="."` to the micro frontend's start page.

**If a micro frontend is down**, the host leaves out its menu and routes and keeps working.

**Shared as singletons** (`shared.ts`): React, React Router, `@midas-ds/components`, `@midas-ds/layout`, `react-aria-components`, `react-aria` and `react-stately`. React Router has to be shared, or the micro frontends' routes don't run inside the host's router.

## Menu badges from Redux

The cases micro frontend keeps its cases in a Redux store (`cases/src/store.ts`), and its menu shows the number of open cases as a badge on "Alla ärenden". Creating or closing a case updates the badge in the host's sidebar.

- **One store for both exposed modules:** the store is a module-level singleton, and the remote has one instance of each module per page, so `./App` and `./menu` share it.
- **No `useSelector` in the menu:** `useMenu` runs in the host's sidebar, outside the `<Provider>` that `./App` renders. It subscribes to the store directly with `useSyncExternalStore` (`cases/src/menu.tsx`).
- **The menu loads the data:** the sidebar shows before anyone opens Ärenden, so `useMenu` dispatches `loadCases` itself. The thunk only loads once, whether the menu or the case list asks first.
- **Redux isn't shared:** nothing Redux-specific crosses into the host, only a hook that returns plain data. Each micro frontend can use whatever state management it likes.
- **The host** renders one component per micro frontend that calls its `useMenu` (`host/src/components/Navigation.tsx`), and puts `badge` on the icon with Midas `Badge`.

## Run

```bash
npm install
npm start               # builds all three apps, then serves them
```

Open http://localhost:5000. Try:

- **Ärenden → Nytt ärende:** the date field follows the host's locale (`ÅÅÅÅ-MM-DD`). Submitting shows a toast in the host's toast region and navigates back to the list.
- **A row in the case list:** opens the case, client side, via a relative `href`.
- **The badge on Alla ärenden:** creating a case raises it, and closing one ("Avsluta ärendet") lowers it.
- **Stop one micro frontend** and reload: its section disappears and the rest keeps working.

Each micro frontend also runs on its own, with its own router and providers (`standalone.tsx`): http://localhost:5001 and http://localhost:5002.

To see what breaks when Midas isn't shared:

```bash
npm run start:without-midas
```

Routing still works, but each micro frontend runs its own copy of Midas: its date fields use the browser's language, its toasts never show, and in development builds Midas warns in the console that several copies are running.
