import { useParams } from 'react-router'
import { Button, Heading, Link, Spinner, Text } from '@midas-ds/components'
import { useAppDispatch, useAppSelector } from '../hooks'
import { closeCase, selectCases, selectCasesLoaded } from '../store'
import { NotFound } from './NotFound'

export const CaseDetails = () => {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const loaded = useAppSelector(selectCasesLoaded)
  const item = useAppSelector(selectCases).find(c => c.id === id)

  if (!loaded) return <Spinner />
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
        <dt>
          <Text>Status</Text>
        </dt>
        <dd>
          <Text>{item.status === 'open' ? 'Öppet' : 'Avslutat'}</Text>
        </dd>
      </dl>
      {item.status === 'open' && (
        <div style={{ marginBottom: '1.5rem' }}>
          {/* Lowers the count on "Alla ärenden" in the host's sidebar */}
          <Button
            variant='secondary'
            onPress={() => dispatch(closeCase(item.id))}
          >
            Avsluta ärendet
          </Button>
        </div>
      )}
      <Link href='.'>Tillbaka till alla ärenden</Link>
    </>
  )
}
