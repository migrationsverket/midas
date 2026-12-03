import { Link } from 'react-router'
import { Heading, Text } from '@midas-ds/components'
import type { LoadedMfe } from '../mfes'

const MfeLink = ({ basePath, useMenu }: LoadedMfe) => (
  <li>
    <Text>
      <Link to={basePath}>{useMenu().title}</Link> på <code>{basePath}</code>
    </Text>
  </li>
)

const withoutMidas = import.meta.env.VITE_WITHOUT_MIDAS as boolean

export const Home = ({ mfes }: { mfes: LoadedMfe[] }) => (
  <>
    <Heading level={1}>Start</Heading>
    <Text>
      Värden äger layouten, routern, språket och toasts. Varje micro frontend
      bestämmer sina egna menyval och sidor, och värden lägger dem under en egen
      sökväg:
    </Text>
    <ul>
      {mfes.map(mfe => (
        <MfeLink
          key={mfe.basePath}
          {...mfe}
        />
      ))}
    </ul>
    <Text>
      {withoutMidas
        ? 'Midas delas inte. Varje micro frontend har en egen kopia: datumfälten följer inte värdens språk, toasts visas inte och Midas varnar i konsolen.'
        : 'React, React Router, Midas och React Aria delas som singletons.'}
    </Text>
  </>
)
