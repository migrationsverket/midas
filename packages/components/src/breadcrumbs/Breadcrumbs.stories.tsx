import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumbs } from './Breadcrumbs'
import { Breadcrumb } from './Breadcrumb'
import { Link } from '../link'
import { childrenSource } from '../utils/childrenSource'

type Item = { title: string; href: string }
type Story = StoryObj<typeof Breadcrumbs<Item>>

const items: Item[] = [
  { title: 'Start', href: '#' },
  { title: 'Jag vill förlänga', href: '#' },
  { title: 'Arbete', href: '#' },
  { title: 'Anställd', href: '#' },
  { title: 'Ansök', href: '#' },
]

export default {
  component: Breadcrumbs,
  subcomponents: { Breadcrumb, Link },
  title: 'Components/Breadcrumbs',
  tags: ['autodocs'],
  parameters: childrenSource(
    'Breadcrumbs',
    `{item => (
  <Breadcrumb
    id={item.title}
    href={item.href}
  >
    {item.title}
  </Breadcrumb>
)}`,
  ),
  args: {
    children: item => (
      <Breadcrumb
        id={item.title}
        href={item.href}
      >
        {item.title}
      </Breadcrumb>
    ),
  },
} satisfies Meta<typeof Breadcrumbs<Item>>

/**
 * Non collapsing breadcrumbs with three items
 */
export const Primary: Story = {
  args: {
    items: items.slice(0, 3),
  },
}

export const Disabled: Story = {
  args: {
    items: items.slice(0, 3),
    isDisabled: true,
  },
}

/**
 * Four items with collapseOverflow don't collapse, since the guidelines only collapse more than four
 */
export const FourItems: Story = {
  args: {
    collapseOverflow: true,
    items: items.slice(0, 4),
  },
}

/**
 * Five items with collapseOverflow will collapse on all screens
 */
export const FiveItems: Story = {
  args: {
    collapseOverflow: true,
    items: items.slice(0, 5),
  },
}
