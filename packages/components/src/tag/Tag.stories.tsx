import { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from './Tag'
import { TagGroup } from './tag-group'
import { TagList } from './tag-list'
import { ScooterIcon } from 'lucide-react'
import { useListData } from 'react-stately'

type Story = StoryObj<typeof Tag>

export default {
  component: Tag,
  subcomponents: {
    TagGroup,
    TagList,
  },
  title: 'Components/Tag',
  tags: ['autodocs'],
  args: {
    children: 'Title',
    className: 'test-class',
  },
  render: args => {
    return (
      <TagGroup aria-label='Taggar'>
        <TagList>
          <Tag {...args} />
        </TagList>
      </TagGroup>
    )
  },
} as Meta<typeof Tag>
export const Primary: Story = {}

export const Blue: Story = {
  args: {
    color: 'sky',
  },
}

export const Green: Story = {
  args: {
    color: 'mint',
  },
}

export const Lagoonblue: Story = {
  args: {
    color: 'lagoon',
  },
}

export const Orange: Story = {
  args: {
    color: 'peach',
  },
}

export const Purple: Story = {
  args: {
    color: 'lavender',
  },
}

export const Red: Story = {
  args: {
    color: 'pippin',
  },
}

export const Teal: Story = {
  args: {
    color: 'teal',
  },
}

export const Yellow: Story = {
  args: {
    color: 'cream',
  },
}

export const Disabled: Story = {
  args: {
    isDisabled: true,
  },
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <ScooterIcon /> Scooters
      </>
    ),
  },
}

/** The remove button is shown when the TagGroup has an `onRemove`, as in
 * React Aria. Delete and Backspace remove the focused tag too. */
export const Dismissable: Story = {
  render: () => {
    const list = useListData({
      initialItems: [
        { id: 'utredning', name: 'Utredning' },
        { id: 'beslut', name: 'Beslut' },
        { id: 'overklagande', name: 'Överklagande' },
      ],
    })

    return (
      <TagGroup
        aria-label='Filter'
        onRemove={keys => list.remove(...keys)}
      >
        <TagList items={list.items}>{item => <Tag>{item.name}</Tag>}</TagList>
      </TagGroup>
    )
  },
}

/** Shown on the components index in the docs, hidden from Storybook */
export const Preview: Story = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: { children: 'Pågående' },
}
