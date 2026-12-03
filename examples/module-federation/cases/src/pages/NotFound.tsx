import { Heading, Link, Text } from '@midas-ds/components'

export const NotFound = () => (
  <>
    <Heading level={1}>Ärendet finns inte</Heading>
    <Text>
      <Link href='.'>Till alla ärenden</Link>
    </Text>
  </>
)
