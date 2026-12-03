// The contract between the host and its micro frontends. Type-only, so
// nothing here ends up in a bundle.
import type { ReactNode } from 'react'

export interface MfeMenuItem {
  title: string
  /** Relative to where the host mounts the micro frontend. '' is its start page */
  path: string
  icon: ReactNode
}

/**
 * What each micro frontend exposes as `./menu`. The micro frontend owns
 * its menu; the host decides where to mount it and renders it.
 */
export interface MfeMenu {
  title: string
  items: MfeMenuItem[]
}

/** Props the host passes to each micro frontend's exposed `./App` */
export interface MfeAppProps {
  /** Where the host mounted the micro frontend, e.g. '/arenden' */
  basePath: string
}
