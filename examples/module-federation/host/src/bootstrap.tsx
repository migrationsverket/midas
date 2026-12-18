// The host (the shell) owns Midas's global CSS and the app-wide providers.
// Remotes render inside them and don't set up their own.
import '@midas-ds/components/default.css'
import '@midas-ds/layout/default.css'
import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Button,
  DialogTrigger,
  GlobalToastRegion,
  Heading,
  I18nProvider,
  Modal,
  Text,
  toastQueue,
} from '@midas-ds/components'
import {
  Header,
  HeaderAction,
  HeaderActions,
  HeaderLogo,
  HeaderTitle,
  Layout,
  LayoutContent,
  Main,
  PanelProvider,
  PanelRegion,
} from '@midas-ds/layout'
import { MessageSquareExclamationPoint } from 'lucide-react'

const Widget = lazy(() => import('remote/Widget'))

const reactOnly = import.meta.env.VITE_REACT_ONLY as boolean

function App() {
  return (
    <I18nProvider locale='sv-SE'>
      <GlobalToastRegion />
      <PanelProvider>
        <Layout>
          <Header>
            <HeaderLogo />
            <HeaderTitle>module federation example</HeaderTitle>
            <HeaderActions>
              <HeaderAction
                icon={<MessageSquareExclamationPoint />}
                onPress={() =>
                  toastQueue.add({
                    message: 'Toast från värden',
                    type: 'info',
                  })
                }
              >
                Host toast
              </HeaderAction>
            </HeaderActions>
          </Header>
          <LayoutContent>
            <Main>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <Heading level={1}>Host</Heading>
                <Text>
                  {reactOnly
                    ? 'Bara React delas. Remoten har en egen kopia av Midas: den följer inte värdens språk, dess toasts visas inte, dess Select går inte att öppna i modalen och dess panelknapp gör ingenting. Midas varnar i konsolen.'
                    : 'React, Midas, layout och React Aria delas som singletons, så remoten använder värdens språk, toasts, modal och paneler.'}
                </Text>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <DialogTrigger>
                    <Button variant='secondary'>
                      Öppna remoten i en modal
                    </Button>
                    <Modal title='Remote i värdens modal'>
                      <Suspense fallback='Laddar…'>
                        <Widget />
                      </Suspense>
                    </Modal>
                  </DialogTrigger>
                </div>
                <Suspense fallback='Laddar remoten…'>
                  <Widget />
                </Suspense>
              </div>
            </Main>
            {/* Panels opened with usePanels(), also from the remote */}
            <PanelRegion />
          </LayoutContent>
        </Layout>
      </PanelProvider>
    </I18nProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
