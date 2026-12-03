// Exposed as reports/menu. The host loads it on startup and calls useMenu
// in its sidebar, under wherever it mounts this micro frontend. This menu
// never changes, so the hook just returns it.
import { ChartColumn, Clock } from 'lucide-react'
import type { MfeMenu } from '../../mfe'

const menu: MfeMenu = {
  title: 'Statistik',
  items: [
    { title: 'Översikt', path: '', icon: <ChartColumn /> },
    {
      title: 'Handläggningstider',
      path: 'handlaggningstider',
      icon: <Clock />,
    },
  ],
}

export const useMenu = () => menu
