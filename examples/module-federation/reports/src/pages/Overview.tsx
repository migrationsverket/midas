import {
  Card,
  CardBody,
  CardHeader,
  Heading,
  Link,
  Text,
} from '@midas-ds/components'

const figures = [
  { heading: '1 284', subHeading: 'Inkomna ärenden i november' },
  { heading: '1 102', subHeading: 'Avgjorda ärenden i november' },
  { heading: '64 dagar', subHeading: 'Median, handläggningstid' },
]

export const Overview = () => (
  <>
    <Heading level={1}>Översikt</Heading>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}
    >
      {figures.map(figure => (
        <Card key={figure.subHeading}>
          <CardHeader
            heading={figure.heading}
            subHeading={figure.subHeading}
          />
          <CardBody>
            <Text>Exempeldata</Text>
          </CardBody>
        </Card>
      ))}
    </div>
    {/* Relative to this micro frontend's root, see MfeRouterProvider */}
    <Link href='handlaggningstider'>Se handläggningstider per ärendetyp</Link>
  </>
)
