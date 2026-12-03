import { Heading, Link, Text } from '@midas-ds/components'

export const NotFound = () => (
  <>
    <Heading level={1}>Sidan finns inte</Heading>
    <Text>
      <Link href='.'>Till statistiköversikten</Link>
    </Text>
  </>
)
