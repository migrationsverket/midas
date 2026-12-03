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
import { useAppDispatch } from '../hooks'
import { addCase, caseTypes } from '../store'

export const NewCase = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    // Raises the count on "Alla ärenden" in the host's sidebar
    dispatch(
      addCase({
        applicant: String(data.get('applicant')),
        type: String(data.get('type')),
        received: String(data.get('received')),
      }),
    )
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
          name='applicant'
          isRequired
        />
        <Select
          label='Typ'
          name='type'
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
          name='received'
          isRequired
        />
        <div>
          <Button type='submit'>Skapa ärende</Button>
        </div>
      </form>
    </>
  )
}
