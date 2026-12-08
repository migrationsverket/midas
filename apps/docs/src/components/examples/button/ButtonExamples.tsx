import { useRef, useState } from 'react'
import {
  Button,
  Checkbox,
  Popover,
  Text,
  Tooltip,
  TooltipTrigger,
} from '@midas-ds/components'

export const UnavailableButtonExample = () => {
  const [hasAccepted, setHasAccepted] = useState(false)
  const [isExplanationOpen, setIsExplanationOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  return (
    <div
      className='card'
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        gap: '1rem',
      }}
    >
      <Checkbox
        isSelected={hasAccepted}
        onChange={setHasAccepted}
      >
        Jag godkänner villkoren
      </Checkbox>
      <TooltipTrigger isDisabled={hasAccepted}>
        <Button
          id='continue'
          ref={triggerRef}
          isUnavailable={!hasAccepted}
          onPress={() =>
            hasAccepted ? console.log('Fortsätter') : setIsExplanationOpen(true)
          }
        >
          Fortsätt
        </Button>
        <Tooltip>Du måste godkänna villkoren för att kunna fortsätta.</Tooltip>
      </TooltipTrigger>
      <Popover
        triggerRef={triggerRef}
        aria-labelledby='continue'
        isOpen={isExplanationOpen}
        onOpenChange={setIsExplanationOpen}
      >
        <Text>
          Läs villkoren och kryssa i rutan ovanför knappen för att kunna
          fortsätta.
        </Text>
      </Popover>
    </div>
  )
}

export const UnavailableButtonWithTextExample = () => (
  <div
    className='card'
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    }}
  >
    <Button
      isUnavailable
      aria-describedby='send-explanation'
    >
      Skicka in
    </Button>
    <Text id='send-explanation'>
      Du behöver fylla i dina kontaktuppgifter i steg 2 innan du kan skicka in.
    </Text>
  </div>
)
