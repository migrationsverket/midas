import { useNavigate } from 'react-router'
import {
  Button,
  DatePicker,
  Heading,
  ListBoxItem,
  Select,
  TextField,
  toastQueue,
} from '@midas-ds/components'
import { caseTypes } from '../data'

export const NewCase = () => {
  const navigate = useNavigate()

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Shows in the host's GlobalToastRegion, as long as Midas is shared
    toastQueue.add(
      { message: 'Ärendet har skapats', type: 'success' },
      { timeout: 5000 },
    )
    navigate('..')
  }

  return (
    <>
      <Heading level={1}>Nytt ärende</Heading>
      <form
        onSubmit={onSubmit}
        style={{ display: 'grid', gap: '1rem', maxWidth: 420 }}
      >
        <TextField
          label='Sökande'
          isRequired
        />
        <Select
          label='Typ'
          isRequired
        >
          {caseTypes.map(type => (
            <ListBoxItem
              key={type}
              id={type}
            >
              {type}
            </ListBoxItem>
          ))}
        </Select>
        {/* Follows the host's locale: ÅÅÅÅ-MM-DD under sv-SE */}
        <DatePicker
          label='Inkom'
          isRequired
        />
        <div>
          <Button type='submit'>Skapa ärende</Button>
        </div>
      </form>
    </>
  )
}
