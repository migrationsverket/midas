import { useEffect } from 'react'
import {
  Cell,
  Column,
  Heading,
  LinkButton,
  Row,
  Spinner,
  Table,
  TableBody,
  TableHeader,
} from '@midas-ds/components'
import { useAppDispatch, useAppSelector } from '../hooks'
import { loadCases, selectCases, selectCasesLoaded } from '../store'

export const CaseList = () => {
  const dispatch = useAppDispatch()
  const cases = useAppSelector(selectCases)
  const loaded = useAppSelector(selectCasesLoaded)

  // Usually already loaded by the menu, see menu.tsx
  useEffect(() => {
    dispatch(loadCases())
  }, [dispatch])

  return (
    <>
      <Heading level={1}>Alla ärenden</Heading>
      {loaded ? (
        <Table aria-label='Ärenden'>
          <TableHeader>
            <Column isRowHeader>Ärende</Column>
            <Column>Sökande</Column>
            <Column>Typ</Column>
            <Column>Inkom</Column>
            <Column>Status</Column>
          </TableHeader>
          <TableBody items={cases}>
            {/* Relative to this micro frontend's root, see MfeRouterProvider */}
            {item => (
              <Row href={item.id}>
                <Cell>{item.id}</Cell>
                <Cell>{item.applicant}</Cell>
                <Cell>{item.type}</Cell>
                <Cell>{item.received}</Cell>
                <Cell>{item.status === 'open' ? 'Öppet' : 'Avslutat'}</Cell>
              </Row>
            )}
          </TableBody>
        </Table>
      ) : (
        <Spinner />
      )}
      <div style={{ marginTop: '1.5rem' }}>
        <LinkButton href='nytt'>Nytt ärende</LinkButton>
      </div>
    </>
  )
}
