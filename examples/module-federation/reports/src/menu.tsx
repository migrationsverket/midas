// Exposed as reports/menu. The host loads it on startup and renders the
// items in its sidebar, under wherever it mounts this micro frontend.
import { ChartColumn, Clock } from 'lucide-react'
import type { MfeMenu } from '../../mfe'

export const menu: MfeMenu = {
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
