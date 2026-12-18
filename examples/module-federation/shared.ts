// Shared dependencies, used by both the host and the remote.
//
// React, Midas, the react-aria family and lucide-react are shared as
// singletons, so the page runs one copy of each. They're the packages Midas
// lists as peer dependencies. @midas-ds/layout is shared too, because its
// React contexts (PanelProvider/usePanels and others) only work when the
// provider and the component reading it come from the same copy. With MFE_SHARE=react-only only React is
// shared, which shows what breaks when each app ships its own Midas.
//
// requiredVersion is a major range: by default Module Federation takes the
// version from package.json, and an app that pins Midas exactly then warns
// (or with strictVersion, fails) whenever another app's version is used.

const singleton = (requiredVersion: string) => ({
  singleton: true,
  requiredVersion,
})

const react = {
  react: singleton('^19.0.0'),
  'react-dom': singleton('^19.0.0'),
  'react/jsx-runtime': singleton('^19.0.0'),
}

const midas = {
  '@midas-ds/components': singleton('^18.0.0'),
  '@midas-ds/layout': singleton('^1.0.0'),
  'react-aria-components': singleton('^1.23.0'),
  'react-aria': singleton('^3.54.0'),
  'react-stately': singleton('^3.52.0'),
  'lucide-react': singleton('^1.1.0'),
}

export const reactOnly = process.env.MFE_SHARE === 'react-only'

export const shared = reactOnly ? react : { ...react, ...midas }
