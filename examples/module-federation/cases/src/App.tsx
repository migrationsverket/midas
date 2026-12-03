// Exposed as cases/App. The host renders it on <basePath>/*, so the routes
// below are relative to wherever the host mounts it.
import { Route, Routes } from 'react-router'
import { Provider } from 'react-redux'
import { MfeRouterProvider } from '../../MfeRouterProvider'
import type { MfeAppProps } from '../../mfe'
import { store } from './store'
import { CaseList } from './pages/CaseList'
import { NewCase } from './pages/NewCase'
import { CaseDetails } from './pages/CaseDetails'
import { NotFound } from './pages/NotFound'

export default function App({ basePath }: MfeAppProps) {
  return (
    // The same store the host's sidebar reads through ./menu
    <Provider store={store}>
      {/* Midas links below take hrefs relative to this micro frontend's root */}
      <MfeRouterProvider basePath={basePath}>
        <Routes>
          <Route
            index
            element={<CaseList />}
          />
          <Route
            path='nytt'
            element={<NewCase />}
          />
          <Route
            path=':id'
            element={<CaseDetails />}
          />
          <Route
            path='*'
            element={<NotFound />}
          />
        </Routes>
      </MfeRouterProvider>
    </Provider>
  )
}
