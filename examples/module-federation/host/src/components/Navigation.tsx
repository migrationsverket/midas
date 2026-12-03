import {
  Navigation as MidasNavigation,
  NavigationItem,
  NavigationSection,
} from '@midas-ds/layout'
import { Badge, BadgeContainer } from '@midas-ds/components'
import { House } from 'lucide-react'
import { NavigationLink } from './NavigationLink'
import type { LoadedMfe } from '../mfes'

const join = (basePath: string, path: string) =>
  path ? `${basePath}/${path}` : basePath

/**
 * One micro frontend's section. A component of its own, so each micro
 * frontend's useMenu is a hook call in its own component
 */
const MfeSection = ({ basePath, useMenu }: LoadedMfe) => {
  const menu = useMenu()

  return (
    <NavigationSection
      title={menu.title}
      items={menu.items.map(item => ({
        ...item,
        id: join(basePath, item.path),
      }))}
    >
      {item => (
        <NavigationItem>
          <NavigationLink
            to={item.id}
            // A micro frontend's start page is only active on exactly its
            // path, so it isn't highlighted together with its sub pages
            end={item.path === ''}
            icon={
              item.badge ? (
                <BadgeContainer>
                  {item.icon}
                  <Badge>{item.badge}</Badge>
                </BadgeContainer>
              ) : (
                item.icon
              )
            }
          >
            {item.title}
          </NavigationLink>
        </NavigationItem>
      )}
    </NavigationSection>
  )
}

/**
 * The host's own links, then one section per micro frontend. Each micro
 * frontend decides its section's title and items; the host puts them under
 * the path it mounted the micro frontend on.
 */
export const Navigation = ({ mfes }: { mfes: LoadedMfe[] }) => (
  <MidasNavigation>
    <NavigationItem>
      <NavigationLink
        to='/'
        end
        icon={<House />}
      >
        Start
      </NavigationLink>
    </NavigationItem>
    {mfes.map(mfe => (
      <MfeSection
        key={mfe.basePath}
        {...mfe}
      />
    ))}
  </MidasNavigation>
)
