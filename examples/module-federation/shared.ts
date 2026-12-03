// Shared dependencies, used by the host and both micro frontends.
//
// React, React Router, Midas and the react-aria family are shared as
// singletons, so the page runs one copy of each. React Router has to be
// shared for the micro frontends' <Routes> to run inside the host's router.
//
// With MFE_SHARE=without-midas, Midas and react-aria aren't shared, which
// shows what breaks when each app ships its own copy.
//
// requiredVersion is a major range: by default Module Federation takes the
// version from package.json, and an app that pins a version exactly then
// warns (or with strictVersion, fails) whenever another app's version is
// used.

const singleton = (requiredVersion: string) => ({
  singleton: true,
  requiredVersion,
})

const react = {
  react: singleton('^19.0.0'),
  'react-dom': singleton('^19.0.0'),
  'react/jsx-runtime': singleton('^19.0.0'),
  'react-router': singleton('^8.0.0'),
}

const midas = {
  '@midas-ds/components': singleton('^17.0.0'),
  '@midas-ds/layout': singleton('^0.2.0'),
  'react-aria-components': singleton('^1.0.0'),
  'react-aria': singleton('^3.0.0'),
  'react-stately': singleton('^3.0.0'),
}

export const withoutMidas = process.env.MFE_SHARE === 'without-midas'

export const shared = withoutMidas ? react : { ...react, ...midas }
