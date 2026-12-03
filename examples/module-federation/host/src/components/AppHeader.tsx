import { Link } from 'react-router'
import { Header, HeaderLogo, HeaderTitle, MobileMenu } from '@midas-ds/layout'
import { Navigation } from './Navigation'
import type { LoadedMfe } from '../mfes'

const title = 'Module Federation'

export const AppHeader = ({ mfes }: { mfes: LoadedMfe[] }) => (
  <Header>
    <MobileMenu title={title}>
      <Navigation mfes={mfes} />
    </MobileMenu>
    <Link to='/'>
      <HeaderLogo />
    </Link>
    <HeaderTitle>{title}</HeaderTitle>
  </Header>
)
