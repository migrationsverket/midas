import {
  NavigationItem,
  NavigationLink,
  SidebarContext,
} from '@midas-ds/layout'
import { Badge, BadgeContainer } from '@midas-ds/components'
import { Bell, FileText } from 'lucide-react'

export const NavigationExample = () => (
  <div className='card'>
    <div style={{ width: 240 }}>
      <SidebarContext.Provider value={{ isCollapsed: false }}>
        <NavigationItem>
          <NavigationLink
            href='#'
            icon={<FileText />}
          >
            Mina ärenden
          </NavigationLink>
        </NavigationItem>
      </SidebarContext.Provider>
    </div>
  </div>
)

export const NavigationBadgeExample = () => (
  <div className='card'>
    <div style={{ width: 240 }}>
      <SidebarContext.Provider value={{ isCollapsed: false }}>
        <NavigationItem>
          <NavigationLink
            href='#'
            icon={
              <BadgeContainer>
                <Bell />
                <Badge>12</Badge>
              </BadgeContainer>
            }
          >
            Meddelanden
          </NavigationLink>
        </NavigationItem>
      </SidebarContext.Provider>
    </div>
  </div>
)
