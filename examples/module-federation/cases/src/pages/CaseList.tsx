import {
  Cell,
  Column,
  Heading,
  LinkButton,
  Row,
  Table,
  TableBody,
  TableHeader,
} from '@midas-ds/components'
import { cases } from '../data'

export const CaseList = () => (
  <>
    <Heading level={1}>Alla ärenden</Heading>
    <Table aria-label='Ärenden'>
      <TableHeader>
        <Column isRowHeader>Ärende</Column>
        <Column>Sökande</Column>
        <Column>Typ</Column>
        <Column>Inkom</Column>
      </TableHeader>
      <TableBody items={cases}>
        {/* Relative to this micro frontend's root, see MfeRouterProvider */}
        {item => (
          <Row href={item.id}>
            <Cell>{item.id}</Cell>
            <Cell>{item.applicant}</Cell>
            <Cell>{item.type}</Cell>
            <Cell>{item.received}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
    <div style={{ marginTop: '1.5rem' }}>
      <LinkButton href='nytt'>Nytt ärende</LinkButton>
    </div>
  </>
)
