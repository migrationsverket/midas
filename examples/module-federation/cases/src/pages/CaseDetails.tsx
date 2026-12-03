import { useParams } from 'react-router'
import { Heading, Link, Text } from '@midas-ds/components'
import { cases } from '../data'
import { NotFound } from './NotFound'

export const CaseDetails = () => {
  const { id } = useParams()
  const item = cases.find(c => c.id === id)

  if (!item) return <NotFound />

  return (
    <>
      <Heading level={1}>Ärende {item.id}</Heading>
      <dl>
        <dt>
          <Text>Sökande</Text>
        </dt>
        <dd>
          <Text>{item.applicant}</Text>
        </dd>
        <dt>
          <Text>Typ</Text>
        </dt>
        <dd>
          <Text>{item.type}</Text>
        </dd>
        <dt>
          <Text>Inkom</Text>
        </dt>
        <dd>
          <Text>{item.received}</Text>
        </dd>
      </dl>
      <Link href='.'>Tillbaka till alla ärenden</Link>
    </>
  )
}
