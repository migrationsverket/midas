import useBaseUrl from '@docusaurus/useBaseUrl'
import {
  Bell,
  CircleQuestionMark,
  House,
  Ellipsis,
  Settings,
  User,
} from 'lucide-react'
import { useMediaQuery } from '@react-spectrum/utils'
import { Menu, MenuItem, MenuPopover, MenuTrigger } from '@midas-ds/components'
import {
  Header,
  HeaderAction,
  HeaderActions,
  HeaderLogo,
  HeaderTitle,
  MobileMenu,
  NavigationItem,
  NavigationLink,
  Navigation,
} from '@midas-ds/layout'

const collapsibleActions = [
  { id: 'profile', label: 'Min profil', icon: <User /> },
  { id: 'settings', label: 'Inställningar', icon: <Settings /> },
  { id: 'help', label: 'Hjälp', icon: <CircleQuestionMark /> },
]

export const BasicHeaderExample = () => (
  <div
    className='card'
    style={{ overflow: 'hidden', padding: 0 }}
  >
    <Header>
      <HeaderLogo />
      <HeaderTitle>Mitt system</HeaderTitle>
      <HeaderActions>
        <HeaderAction icon={<Bell />}>Notiser</HeaderAction>
      </HeaderActions>
      <MobileMenu title='Mitt system'>
        <Navigation>
          <NavigationItem>
            <NavigationLink
              href='/'
              icon={<House />}
              isActive
            >
              Hem
            </NavigationLink>
          </NavigationItem>
        </Navigation>
      </MobileMenu>
    </Header>
  </div>
)

export const OverflowHeaderExample = () => {
  const isNarrow = useMediaQuery('(max-width: 700px)')

  return (
    <div
      className='card'
      style={{ overflow: 'hidden', padding: 0 }}
    >
      <Header>
        <HeaderLogo />
        <HeaderTitle>Mitt system</HeaderTitle>
        <HeaderActions>
          <HeaderAction icon={<Bell />}>Notiser</HeaderAction>
          {isNarrow ? (
            <MenuTrigger>
              <HeaderAction
                aria-label='Fler alternativ'
                icon={<Ellipsis />}
              />
              <MenuPopover>
                <Menu>
                  {collapsibleActions.map(action => (
                    <MenuItem
                      key={action.id}
                      id={action.id}
                    >
                      {action.label}
                    </MenuItem>
                  ))}
                </Menu>
              </MenuPopover>
            </MenuTrigger>
          ) : (
            collapsibleActions.map(action => (
              <HeaderAction
                key={action.id}
                icon={action.icon}
              >
                {action.label}
              </HeaderAction>
            ))
          )}
        </HeaderActions>
      </Header>
    </div>
  )
}

export const HeaderActionsExample = () => {
  return (
    <div
      className='card'
      style={{ overflow: 'hidden', padding: 0 }}
    >
      <Header>
        <HeaderLogo />
        <HeaderTitle>Mitt system</HeaderTitle>
        <HeaderActions>
          <HeaderAction icon={<Bell />}>Notiser</HeaderAction>
          <HeaderAction icon={<User />}>Min profil</HeaderAction>
          <HeaderAction icon={<Settings />}>Inställningar</HeaderAction>
        </HeaderActions>
      </Header>
    </div>
  )
}

export const VerticalHeaderActionsExample = () => (
  <div
    className='card'
    style={{ overflow: 'hidden', padding: 0 }}
  >
    <Header>
      <HeaderLogo />
      <HeaderTitle>Mitt system</HeaderTitle>
      <HeaderActions orientation='vertical'>
        <HeaderAction icon={<Bell />}>Notiser</HeaderAction>
        <HeaderAction icon={<User />}>Min profil</HeaderAction>
        <HeaderAction icon={<Settings />}>Inställningar</HeaderAction>
      </HeaderActions>
    </Header>
  </div>
)

export const MobileHeaderExample = () => {
  const url = useBaseUrl('/layout-examples/header-mobile')
  return (
    <div
      className='card'
      style={{
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <iframe
        title='Header with mobile menu example'
        style={{ width: '60%', height: 72, border: 'none', display: 'block' }}
        src={url}
      />
    </div>
  )
}
