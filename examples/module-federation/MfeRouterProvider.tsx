// Used by both micro frontends. In a real setup this would live in a small
// package the micro frontends share.
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { RouterProvider } from '@midas-ds/components'

interface Props {
  /** Where the host mounted the micro frontend, from MfeAppProps */
  basePath: string
  children: ReactNode
}

/**
 * Lets Midas components in a micro frontend (Link, LinkButton, table rows
 * and so on) take hrefs relative to the micro frontend's root, without
 * knowing where the host mounted it: href="nytt" goes to <basePath>/nytt,
 * and href="." to the micro frontend's start page. Absolute hrefs, like
 * "/statistik", are left as they are.
 */
export const MfeRouterProvider = ({ basePath, children }: Props) => {
  const navigate = useNavigate()

  const href = (to: string) => {
    if (to.startsWith('/')) return to
    if (to === '.') return basePath || '/'
    return `${basePath}/${to}`
  }

  return (
    <RouterProvider
      navigate={to => navigate(href(to))}
      useHref={href}
    >
      {children}
    </RouterProvider>
  )
}
