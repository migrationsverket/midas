import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchField } from './SearchField'

type Story = StoryObj<typeof SearchField>

export default {
  component: SearchField,
  title: 'Components/SearchField',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    errorPosition: 'top',
    className: 'test-class',
    size: 'large',
  },
} satisfies Meta<typeof SearchField>

/**
 * Enter calls `onSubmit`. For a visible submit button, compose your own
 * `Button` next to the field.
 */
export const Primary: Story = {
  args: {
    placeholder: 'Sök efter en person',
  },
}

export const CustomValidation: Story = {
  args: {
    placeholder: 'Sök efter "secret"',
    validate: (value: string) =>
      value === 'secret' ? 'Sök inte efter hemligheter' : true,
  },
}

export const Invalid: Story = {
  args: {
    placeholder: 'Sök efter dokument',
    isInvalid: true,
    errorMessage: 'Något gick fel, var god försök igen',
  },
}

export const Disabled: Story = {
  args: {
    placeholder: 'Sök efter dokument',
    isDisabled: true,
  },
}

export const WithHelpPopover: Story = {
  args: {
    ...Primary.args,
    label: 'Sök person',
    popover: {
      children:
        'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information',
    },
  },
}

export const WithLabelAndDescription: Story = {
  args: {
    ...Primary.args,
    label: 'Sök person',
    description: 'Ange namn, personnummer eller ärendenummer',
  },
}

/** Shown on the components index in the docs, hidden from Storybook */
export const Preview: Story = {
  ...Primary,
  tags: ['!dev', '!autodocs', '!snapshot'],
  // Rendered wider so it looks like a field in a form, not squeezed into the card
  parameters: { indexPreview: { width: '480px' } },
}

/** Fills the width in a container that sizes to its content, like a row of
 * filters, the same way as the other fields */
export const InFlexRow: Story = {
  args: { label: 'Sök' },
  // Centered would shrink the row itself to its content
  parameters: { layout: 'padded' },
  decorators: [
    Story => (
      <div style={{ display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
}
