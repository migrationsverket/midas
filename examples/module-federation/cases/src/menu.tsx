// Exposed as cases/menu. The host loads it on startup and renders the items
// in its sidebar, under wherever it mounts this micro frontend.
import { FolderOpen, Plus } from 'lucide-react'
import type { MfeMenu } from '../../mfe'

export const menu: MfeMenu = {
  title: 'Ärenden',
  items: [
    { title: 'Alla ärenden', path: '', icon: <FolderOpen /> },
    { title: 'Nytt ärende', path: 'nytt', icon: <Plus /> },
  ],
}
