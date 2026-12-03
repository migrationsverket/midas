// The host owns Midas's global CSS and the app-wide providers. Micro
// frontends render inside them and don't set up their own.
import '@midas-ds/components/default.css'
import '@midas-ds/layout/default.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { loadMfes } from './mfes'

const loaded = await loadMfes()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App mfes={loaded} />
  </StrictMode>,
)
