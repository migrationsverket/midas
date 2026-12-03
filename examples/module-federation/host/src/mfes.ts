import { lazy, type ComponentType } from 'react'
import type { MfeAppProps, MfeMenuModule } from '../../mfe'

export interface Mfe {
  /** Where the host mounts the micro frontend. The host owns this */
  basePath: string
  loadMenu: () => Promise<MfeMenuModule>
  App: ComponentType<MfeAppProps>
}

export interface LoadedMfe extends Mfe {
  useMenu: MfeMenuModule['useMenu']
}

export const mfes: Mfe[] = [
  {
    basePath: '/arenden',
    loadMenu: () => import('cases/menu'),
    App: lazy(() => import('cases/App')),
  },
  {
    basePath: '/statistik',
    loadMenu: () => import('reports/menu'),
    App: lazy(() => import('reports/App')),
  },
]

/**
 * Loads every micro frontend's menu. One that's down is left out, with its
 * menu and its routes, instead of taking the whole host down
 */
export const loadMfes = async (): Promise<LoadedMfe[]> => {
  const results = await Promise.allSettled(mfes.map(mfe => mfe.loadMenu()))

  return mfes.flatMap((mfe, i) => {
    const result = results[i]
    if (result.status === 'rejected') {
      console.error(`Could not load ${mfe.basePath}`, result.reason)
      return []
    }
    return [{ ...mfe, useMenu: result.value.useMenu }]
  })
}
