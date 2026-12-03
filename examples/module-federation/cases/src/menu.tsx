// Exposed as cases/menu. The host calls useMenu in its sidebar, outside
// this micro frontend's <Provider>, so it reads the store directly instead
// of through useSelector.
import { useEffect, useSyncExternalStore } from 'react'
import { FolderOpen, Plus } from 'lucide-react'
import type { MfeMenu } from '../../mfe'
import { loadCases, selectOpenCount, store } from './store'

const getOpenCount = () => selectOpenCount(store.getState())

export const useMenu = (): MfeMenu => {
  const openCount = useSyncExternalStore(store.subscribe, getOpenCount)

  // The menu shows before anyone has opened this micro frontend, so it
  // starts loading the cases itself rather than waiting for ./App to mount
  useEffect(() => {
    store.dispatch(loadCases())
  }, [])

  return {
    title: 'Ärenden',
    items: [
      {
        title: 'Alla ärenden',
        path: '',
        icon: <FolderOpen />,
        badge: openCount,
      },
      { title: 'Nytt ärende', path: 'nytt', icon: <Plus /> },
    ],
  }
}
