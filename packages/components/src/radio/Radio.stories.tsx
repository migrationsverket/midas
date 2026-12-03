import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio, RadioGroup } from '.'

type Story = StoryObj<typeof Radio>

export default {
  title: 'Components/Radio',
  args: {
    children: 'Standard Shipping (Free)',
    isDisabled: false,
  },
  component: Radio,
  decorators: Story => (
    <RadioGroup>
      <Story />
    </RadioGroup>
  ),
  tags: ['!autodocs', '!dev'],
} satisfies Meta<typeof Radio>

export const Primary: Story = {}

export const Disabled: Story = {
  args: {
    isDisabled: true,
  },
}

/** Shown on the components index in the docs, hidden from Storybook */
export const Preview: Story = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: { children: 'Telefon' },
}
