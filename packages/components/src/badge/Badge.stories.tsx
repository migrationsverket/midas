import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell } from 'lucide-react'
import { Badge } from './Badge'
import { Button } from '../button'
import { BadgeContainer } from './BadgeContainer'
import { Cell, Column, Row, Table, TableBody, TableHeader } from '../table'

type Story = StoryObj<typeof Badge>

export default {
  component: Badge,
  title: 'Components/Badge',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
**Spike:** Badge has two looks, and where you place it decides which one you get.

- **Inside \`BadgeContainer\`** it's a notification: the red bubble pinned to the top-right corner of an icon. It's always red, \`color\` has no effect. This is unchanged.
- **On its own** it's a static status label, e.g. in a table cell, a list or a card. It sits inline with the text, uses body text size and takes an optional \`color\`: \`success\`, \`info\`, \`important\` or \`warning\` (same names and colors as InfoBanner). Without \`color\` it's neutral.

A standalone badge is never interactive: no \`onClick\`, hover or focus. If the user can remove or select it, use Tag inside a TagGroup instead.

Before this spike, a badge outside a container fell back to an unstyled red bubble, and the docs only described it inside a container. Only the standalone look is new.
`,
      },
    },
  },
  args: {},
  render: args => (
    <Button
      variant='icon'
      aria-label='Notifications'
    >
      <BadgeContainer>
        <Bell />
        <Badge
          {...args}
          data-testid='badge'
        />
      </BadgeContainer>
    </Button>
  ),
} satisfies Meta<typeof Badge>

/** Notification without a count: a dot on the icon */
export const NoLabel: Story = {}

/** Notification with a count */
export const WithLabel: Story = {
  args: {
    children: '1',
  },
}

export const LongLabel: Story = {
  args: {
    children: '123',
  },
}

/**
 * A standalone badge is a status label. Without `color` it's neutral, and the
 * status colors reuse the support tokens from InfoBanner.
 */
export const Status: Story = {
  tags: ['!snapshot'],
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Badge>New</Badge>
      <Badge color='success'>Done</Badge>
      <Badge color='info'>In progress</Badge>
      <Badge color='important'>Waiting</Badge>
      <Badge color='warning'>Rejected</Badge>
    </div>
  ),
}

/**
 * The same component in both places. The `color` on the badge in the
 * container is ignored, because a notification is always red.
 */
export const StandaloneVsContainer: Story = {
  tags: ['!snapshot'],
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Button
        variant='icon'
        aria-label='3 unread notifications'
      >
        <BadgeContainer>
          <Bell />
          <Badge color='success'>3</Badge>
        </BadgeContainer>
      </Button>
      <Badge color='success'>3 unread</Badge>
    </div>
  ),
}

/** Inline with text, the badge follows the line instead of breaking out of it */
export const InText: Story = {
  tags: ['!snapshot'],
  render: () => (
    <p style={{ maxWidth: '20rem' }}>
      The case has been <Badge color='info'>In progress</Badge> since 3 March.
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

/** The main use case from the ticket: scanning statuses in a table */
export const InTable: Story = {
  tags: ['!snapshot'],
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
              <Badge color={item.status}>{item.label}</Badge>
            </Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  ),
}
