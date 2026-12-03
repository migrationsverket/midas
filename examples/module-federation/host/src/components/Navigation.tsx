import {
  Navigation as MidasNavigation,
  NavigationItem,
  NavigationSection,
} from '@midas-ds/layout'
import { House } from 'lucide-react'
import { NavigationLink } from './NavigationLink'
import type { LoadedMfe } from '../mfes'

const join = (basePath: string, path: string) =>
  path ? `${basePath}/${path}` : basePath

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
    {mfes.map(({ basePath, menu }) => (
      <NavigationSection
        key={basePath}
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
              icon={item.icon}
            >
              {item.title}
            </NavigationLink>
          </NavigationItem>
        )}
      </NavigationSection>
    ))}
  </MidasNavigation>
)
