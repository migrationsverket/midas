import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './Checkbox'

type Story = StoryObj<typeof Checkbox>

export default {
  component: Checkbox,
  title: 'Components/Checkbox',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    isDisabled: false,
    isIndeterminate: false,
    isInvalid: false,
    isReadOnly: false,
    isRequired: false,
    value: 'unsubscribe',
    children: 'Unsubscribe',
  },
} satisfies Meta<typeof Checkbox>

export const Primary: Story = {
  args: {
    className: 'test-class',
  },
}

export const Contained: Story = {
  args: {
    isContained: true,
  },
}

export const Disabled: Story = {
  args: {
    isDisabled: true,
  },
}

export const ReadOnly: Story = {
  args: {
    isReadOnly: true,
    isSelected: true,
  },
}

export const Invalid: Story = {
  args: {
    isInvalid: true,
  },
}

export const Indeterminate: Story = {
  args: {
    isIndeterminate: true,
  },
}

export const Selected: Story = {
  args: {
    isSelected: true,
  },
}

export const WithDescription: Story = {
  args: {
    description: 'Du kan när som helst ändra detta i dina kontoinställningar',
  },
  tags: ['!dev', '!autodocs', '!snapshot'],
}

export const WithErrorMessage: Story = {
  args: {
    isInvalid: true,
    errorMessage: 'Du måste godkänna villkoren',
  },
  tags: ['!dev', '!autodocs', '!snapshot'],
}

export const Required: Story = {
  args: {
    isRequired: true,
  },
  tags: ['!dev', '!autodocs', '!snapshot'],
  render: ({ ...args }) => {
    return (
      <form>
        <Checkbox
          value='unsubscribe'
          {...args}
        >
          Unsubscribe
        </Checkbox>
        <button type='submit'>submit</button>
      </form>
    )
  },
}

/** Shown on the components index in the docs, hidden from Storybook */
export const Preview: Story = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: { children: 'Jag har läst informationen' },
}
