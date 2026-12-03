import { Heading, ProgressBar, Text } from '@midas-ds/components'

// Share of cases decided within the target time
const times = [
  { type: 'Arbetstillstånd', value: 82 },
  { type: 'Uppehållstillstånd', value: 67 },
  { type: 'Medborgarskap', value: 45 },
]

export const ProcessingTimes = () => (
  <>
    <Heading level={1}>Handläggningstider</Heading>
    <Text>Andel ärenden som avgjorts inom målet, per ärendetyp.</Text>
    <div
      style={{
        display: 'grid',
        gap: '1.5rem',
        maxWidth: 480,
        marginTop: '1.5rem',
      }}
    >
      {times.map(time => (
        <ProgressBar
          key={time.type}
          label={time.type}
          value={time.value}
          showValueLabel
        />
      ))}
    </div>
  </>
)
