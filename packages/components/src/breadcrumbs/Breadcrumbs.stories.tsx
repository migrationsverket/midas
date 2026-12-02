import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumbs } from './Breadcrumbs'
import { Breadcrumb } from './Breadcrumb'
import { Link } from '../link'
import { MenuItem } from '../menu'
import { childrenSource } from '../utils/childrenSource'

type Item = { title: string; href: string }
type Story = StoryObj<typeof Breadcrumbs<Item>>

export default {
  component: Breadcrumbs,
  subcomponents: { Breadcrumb, Link },
  title: 'Components/Breadcrumbs',
  tags: ['autodocs'],
  parameters: childrenSource(
    'Breadcrumbs',
    `{item => (
  <Breadcrumb id={item.title}>
    <Link href={item.href}>{item.title}</Link>
  </Breadcrumb>
)}`,
  ),
  args: {
    items: [
      { title: 'Jag vill förlänga', href: '#' },
      { title: 'Arbete', href: '#' },
      { title: 'Anställd', href: '#' },
    ],
    children: item => (
      <Breadcrumb id={item.title}>
        <Link href={item.href}>{item.title}</Link>
      </Breadcrumb>
    ),
  },
} satisfies Meta<typeof Breadcrumbs<Item>>

export const Primary: Story = {}

export const Disabled: Story = {
  args: {
    isDisabled: true,
  },
}

export const Overflow: Story = {
  args: {
    maxVisibleItems: 4,
    items: [
      { title: 'Start', href: '#' },
      { title: 'Jag vill förlänga', href: '#' },
      { title: 'Arbete', href: '#' },
      { title: 'Anställd', href: '#' },
      { title: 'Ansök', href: '#' },
    ],
    renderOverflowItem: item => (
      <MenuItem
        id={item.title}
        href={item.href}
      >
        {item.title}
      </MenuItem>
    ),
  },
}
