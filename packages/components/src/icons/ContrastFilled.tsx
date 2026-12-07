'use client'
import { createLucideIcon } from 'lucide-react'

/**
 * Lucide's `Contrast` with the right half filled, used for the system color
 * scheme. Built with `createLucideIcon`, so it takes the same props as any
 * Lucide icon and follows the app's `LucideProvider`.
 */
export const ContrastFilled = createLucideIcon('contrast-filled', [
  ['circle', { cx: '12', cy: '12', r: '10', key: 'circle' }],
  [
    'path',
    {
      d: 'M12 2a10 10 0 0 1 0 20Z',
      fill: 'currentColor',
      stroke: 'none',
      key: 'half',
    },
  ],
])
