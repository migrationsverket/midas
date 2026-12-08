import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Plus, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button, ButtonProps } from './Button'
import { Checkbox } from '../checkbox'
import { DialogTrigger } from '../modal'
import { Popover } from '../popover'
import { Text } from '../text'

const meta: Meta<typeof Button> = {
  component: Button,
  title: 'Components/Button',
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    children: 'Button',
    size: 'large',
    isPending: false,
  },
  argTypes: {
    children: { type: 'string' },
    isDisabled: {
      options: [true, false],
      control: { type: 'radio' },
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: {
    children: 'Button',
    className: 'test-class',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
}

export const TertiaryWithIcon: Story = {
  args: {
    children: 'Lägg till',
    variant: 'tertiary',
    icon: Plus,
  },
}

export const PrimaryDisabled: Story = {
  args: {
    variant: 'primary',
    isDisabled: true,
    children: 'Lägg till',
  },
}

export const SecondaryDisabled: Story = {
  args: {
    variant: 'secondary',
    isDisabled: true,
  },
}

export const PrimaryFullwidth = {
  args: {
    children: 'Button',
    fullwidth: true,
  },
}

export const Icon = {
  args: {
    children: undefined,
    icon: X,
    variant: 'icon',
    'aria-label': 'Stäng',
  },
}

export const Danger: Story = {
  args: {
    children: 'Button',
    variant: 'danger',
  },
}

export const Unavailable: Story = {
  args: {
    isUnavailable: true,
    children: 'Flytta ärende',
  },
}

const variants = ['primary', 'secondary', 'tertiary', 'danger'] as const

/** Every variant in both sizes, with and without an icon, for the visual
 * tests. The hovered look is only reachable with a pointer */
export const UnavailableVariants: Story = {
  tags: ['!autodocs'],
  render: args => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {(['large', 'medium'] as const).map(size =>
        variants
          .map(variant => (
            <div
              key={`${size}-${variant}`}
              style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
            >
              {(
                [
                  {},
                  { icon: Plus },
                  { icon: ArrowRight, iconPlacement: 'right' },
                ] satisfies Partial<ButtonProps>[]
              ).map((iconProps, index) => (
                <Button
                  key={index}
                  {...args}
                  {...iconProps}
                  size={size}
                  variant={variant}
                  isUnavailable
                >
                  Knapp
                </Button>
              ))}
            </div>
          ))
          .concat(
            <Button
              key={`${size}-icon`}
              {...args}
              size={size}
              variant='icon'
              icon={X}
              aria-label='Stäng'
              isUnavailable
            >
              {undefined}
            </Button>,
          ),
      )}
    </div>
  ),
}

/** The app explains why the action is blocked, here in a Popover. The
 * button stays focusable and pressable, and `aria-describedby` lets screen
 * readers hear the reason on focus */
export const UnavailableWithPopover: Story = {
  args: {
    isUnavailable: true,
    children: 'Flytta ärende',
    'aria-describedby': 'unavailable-reason',
  },
  parameters: { layout: 'centered' },
  render: args => (
    <>
      <DialogTrigger>
        <Button {...args} />
        <Popover placement='bottom'>
          <Text>
            Ärendet kan inte flyttas förrän alla handlingar är registrerade.
            Registrera de handlingar som saknas och försök igen.
          </Text>
        </Popover>
      </DialogTrigger>
      <span
        id='unavailable-reason'
        hidden
      >
        Ärendet kan inte flyttas förrän alla handlingar är registrerade
      </span>
    </>
  ),
}

/** One button whose press depends on the state: while the action is blocked
 * it explains why, once it's available it performs the action. The popover is
 * controlled and anchored with `triggerRef`, so the button itself never
 * changes and keeps focus when the state changes */
export const UnavailableUntilReady: Story = {
  tags: ['!snapshot'],
  args: { children: 'Flytta ärende' },
  parameters: { layout: 'centered' },
  render: function Render(args) {
    const [isReady, setIsReady] = useState(false)
    const [isExplanationOpen, setIsExplanationOpen] = useState(false)
    const [isMoved, setIsMoved] = useState(false)
    const triggerRef = useRef<HTMLButtonElement>(null)

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'start',
          gap: '1rem',
        }}
      >
        <Checkbox
          isSelected={isReady}
          onChange={setIsReady}
        >
          Alla handlingar är registrerade
        </Checkbox>
        <Button
          {...args}
          id='move-case'
          ref={triggerRef}
          isUnavailable={!isReady}
          aria-describedby={isReady ? undefined : 'not-ready-reason'}
          onPress={() =>
            isReady ? setIsMoved(true) : setIsExplanationOpen(true)
          }
        />
        <span
          id='not-ready-reason'
          hidden
        >
          Ärendet kan inte flyttas förrän alla handlingar är registrerade
        </span>
        <Popover
          triggerRef={triggerRef}
          // Outside a DialogTrigger the popover isn't named after its trigger
          aria-labelledby='move-case'
          isOpen={isExplanationOpen}
          onOpenChange={setIsExplanationOpen}
          placement='bottom'
        >
          <Text>
            Ärendet kan inte flyttas förrän alla handlingar är registrerade.
            Registrera de handlingar som saknas och försök igen.
          </Text>
        </Popover>
        <Text role='status'>{isMoved ? 'Ärendet är flyttat' : ''}</Text>
      </div>
    )
  },
}

/** Shown on the components index in the docs, hidden from Storybook */
export const Preview: Story = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: { children: 'Spara' },
}
