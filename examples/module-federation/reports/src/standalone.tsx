// Only used when this micro frontend runs on its own, at
// http://localhost:5002. It sets up what the host normally provides: global
// CSS, router, locale and toast region. The exposed modules don't import
// default.css, so they never override the host's design tokens.
import '@midas-ds/components/default.css'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import {
  GlobalToastRegion,
  I18nProvider,
  Link,
  RouterProvider,
} from '@midas-ds/components'
import { useNavigate } from 'react-router'
import App from './App'
import { useMenu } from './menu'

const Nav = () => {
  const navigate = useNavigate()
  const menu = useMenu()
  return (
    <RouterProvider navigate={navigate}>
      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        {menu.items.map(item => (
          <Link
            key={item.path}
            href={`/${item.path}`}
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </RouterProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <I18nProvider locale='sv-SE'>
    <BrowserRouter>
      <main style={{ padding: '2rem' }}>
        <Nav />
        <Routes>
          <Route
            path='/*'
            element={<App basePath='' />}
          />
        </Routes>
      </main>
    </BrowserRouter>
    <GlobalToastRegion />
  </I18nProvider>,
)
