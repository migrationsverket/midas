// Exposed as reports/App. The host renders it on <basePath>/*, so the
// routes below are relative to wherever the host mounts it.
import { Route, Routes } from 'react-router'
import { MfeRouterProvider } from '../../MfeRouterProvider'
import type { MfeAppProps } from '../../mfe'
import { Overview } from './pages/Overview'
import { ProcessingTimes } from './pages/ProcessingTimes'
import { NotFound } from './pages/NotFound'

export default function App({ basePath }: MfeAppProps) {
  return (
    // Midas links below take hrefs relative to this micro frontend's root
    <MfeRouterProvider basePath={basePath}>
      <Routes>
        <Route
          index
          element={<Overview />}
        />
        <Route
          path='handlaggningstider'
          element={<ProcessingTimes />}
        />
        <Route
          path='*'
          element={<NotFound />}
        />
      </Routes>
    </MfeRouterProvider>
  )
}
