import { Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { GlobalToastRegion, I18nProvider, Spinner } from '@midas-ds/components'
import { Layout, LayoutContent, Main, Sidebar } from '@midas-ds/layout'
import { AppHeader } from './components/AppHeader'
import { Navigation } from './components/Navigation'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import type { LoadedMfe } from './mfes'

export const App = ({ mfes }: { mfes: LoadedMfe[] }) => (
  <I18nProvider locale='sv-SE'>
    <BrowserRouter>
      <Layout>
        <AppHeader mfes={mfes} />
        <LayoutContent>
          <Sidebar title='Navigering'>
            <Navigation mfes={mfes} />
          </Sidebar>
          <Main>
            <Suspense fallback={<Spinner />}>
              <Routes>
                <Route
                  index
                  element={<Home mfes={mfes} />}
                />
                {/* Each micro frontend gets its own sub route and owns everything under it */}
                {mfes.map(({ basePath, App }) => (
                  <Route
                    key={basePath}
                    path={`${basePath}/*`}
                    element={<App basePath={basePath} />}
                  />
                ))}
                <Route
                  path='*'
                  element={<NotFound />}
                />
              </Routes>
            </Suspense>
          </Main>
        </LayoutContent>
      </Layout>
    </BrowserRouter>
    <GlobalToastRegion />
  </I18nProvider>
)
