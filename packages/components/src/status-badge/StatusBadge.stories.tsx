import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusBadge } from './StatusBadge'
import { Cell, Column, Row, Table, TableBody, TableHeader } from '../table'

type Story = StoryObj<typeof StatusBadge>

export default {
  component: StatusBadge,
  title: 'Components/StatusBadge',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
**Spike:** a static status label, e.g. in a table cell, a list or a card. It sits inline with the text and takes an optional \`type\`: \`success\`, \`info\`, \`important\` or \`warning\` (same names and colors as InfoBanner). Without \`type\` it's neutral.

The color only adds emphasis, so the text has to carry the status on its own.

StatusBadge is never interactive: no \`onClick\`, hover or focus. Related components:

- **Badge** in a \`BadgeContainer\` is a notification, the red bubble on the corner of an icon.
- **Tag** in a TagGroup is for items the user can select or remove.
`,
      },
    },
  },
  args: {
    children: 'In progress',
  },
} satisfies Meta<typeof StatusBadge>

export const Primary: Story = {}

/** The status colors reuse the support tokens from InfoBanner */
export const Types: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <StatusBadge>New</StatusBadge>
      <StatusBadge type='success'>Done</StatusBadge>
      <StatusBadge type='info'>In progress</StatusBadge>
      <StatusBadge type='important'>Waiting</StatusBadge>
      <StatusBadge type='warning'>Rejected</StatusBadge>
    </div>
  ),
}

/** Inline with text, the badge follows the line instead of breaking out of it */
export const InText: Story = {
  render: () => (
    <p style={{ maxWidth: '20rem' }}>
      The case has been <StatusBadge type='info'>In progress</StatusBadge>{' '}
      since 3 March.
    </p>
  ),
}

const cases = [
  {
    id: 1,
    number: '2026-0412',
    type: 'Application',
    status: 'success',
    label: 'Done',
  },
  {
    id: 2,
    number: '2026-0413',
    type: 'Report',
    status: 'info',
    label: 'In progress',
  },
  {
    id: 3,
    number: '2026-0414',
    type: 'Application',
    status: 'important',
    label: 'Awaiting reply',
  },
  {
    id: 4,
    number: '2026-0415',
    type: 'Appeal',
    status: 'warning',
    label: 'Rejected',
  },
  {
    id: 5,
    number: '2026-0416',
    type: 'Inquiry',
    status: undefined,
    label: 'New',
  },
] as const

/** Scanning statuses in a table */
export const InTable: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Table aria-label='Cases'>
      <TableHeader>
        <Column isRowHeader>Case</Column>
        <Column>Type</Column>
        <Column>Status</Column>
      </TableHeader>
      <TableBody items={cases}>
        {item => (
          <Row>
            <Cell>{item.number}</Cell>
            <Cell>{item.type}</Cell>
            <Cell>
              <StatusBadge type={item.status}>{item.label}</StatusBadge>
            </Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  ),
}
