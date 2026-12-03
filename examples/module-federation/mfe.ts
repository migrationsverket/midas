// The contract between the host and its micro frontends. Type-only, so
// nothing here ends up in a bundle.
import type { ReactNode } from 'react'

export interface MfeMenuItem {
  title: string
  /** Relative to where the host mounts the micro frontend. '' is its start page */
  path: string
  icon: ReactNode
  /** A count shown on the icon, e.g. open cases. Hidden when 0 or left out */
  badge?: number
}

/**
 * A micro frontend's menu: a section title and its items. The micro
 * frontend owns its menu; the host decides where to mount it and renders it.
 */
export interface MfeMenu {
  title: string
  items: MfeMenuItem[]
}

/**
 * What each micro frontend exposes as `./menu`. A hook rather than plain
 * data, so the menu can change, e.g. with state in the micro frontend. The
 * host calls it in its own sidebar, outside the micro frontend's providers
 */
export interface MfeMenuModule {
  useMenu: () => MfeMenu
}

/** Props the host passes to each micro frontend's exposed `./App` */
export interface MfeAppProps {
  /** Where the host mounted the micro frontend, e.g. '/arenden' */
  basePath: string
}
