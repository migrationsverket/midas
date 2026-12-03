import { Link } from 'react-router'
import { Heading, Text } from '@midas-ds/components'

export const NotFound = () => (
  <>
    <Heading level={1}>Sidan finns inte</Heading>
    <Text>
      <Link to='/'>Till startsidan</Link>
    </Text>
  </>
)
