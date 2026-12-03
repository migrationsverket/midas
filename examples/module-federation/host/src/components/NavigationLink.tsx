import {
  NavigationLink as MidasNavigationLink,
  type NavigationLinkProps,
} from '@midas-ds/layout'
import { Link, useMatch } from 'react-router'

type Props = NavigationLinkProps<typeof Link> & {
  to: string
  /** Only active on exactly this path, not on paths below it */
  end?: boolean
}

export const NavigationLink = ({ to, end = false, ...props }: Props) => {
  const isActive = useMatch({ path: to, end }) !== null

  return (
    <MidasNavigationLink
      to={to}
      as={Link}
      isActive={isActive}
      {...props}
    />
  )
}
