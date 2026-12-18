// Only used when the remote runs on its own, at http://localhost:5001.
// This is the only place the remote imports Midas's global CSS and renders
// the providers: the module it exposes doesn't, so it never overrides the
// host's design tokens and uses the host's providers instead.
import '@midas-ds/components/default.css'
import '@midas-ds/layout/default.css'
import { createRoot } from 'react-dom/client'
import { GlobalToastRegion } from '@midas-ds/components'
import {
  Layout,
  LayoutContent,
  Main,
  PanelProvider,
  PanelRegion,
} from '@midas-ds/layout'
import Widget from './Widget'

createRoot(document.getElementById('root')!).render(
  <PanelProvider>
    <GlobalToastRegion />
    <Layout>
      <LayoutContent>
        <Main>
          <Widget />
        </Main>
        <PanelRegion />
      </LayoutContent>
    </Layout>
  </PanelProvider>,
)
