import type { Meta, StoryObj } from '@storybook/react-vite'
import { type Fruit, fruit, optionsWithSections } from '@midas-ds/test-utils'
import { ListBox } from './ListBox'
import { ListBoxItem } from './ListBoxItem'
import { ListBoxSection } from './ListBoxSection'
import { ListBoxHeader } from './ListBoxHeader'
import { Collection } from '../aria'
import { childrenSource } from '../utils/childrenSource'
import { Text } from '../text'

type Story<T extends object = Fruit> = StoryObj<typeof ListBox<T>>

export default {
  component: ListBox,
  subcomponents: { ListBoxItem },
  tags: ['autodocs'],
  title: 'Internal/ListBox',
  parameters: {
    layout: 'fullscreen',
    ...childrenSource(
      'ListBox',
      '{item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}',
    ),
  },
  args: {
    'aria-label': 'fruit',
    children: item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>,
    items: fruit,
  },
} satisfies Meta<typeof ListBox<Fruit>>

export const SelectionModeSingle: Story = {
  args: {
    selectionMode: 'single',
  },
}

export const Sectioned: Story<(typeof optionsWithSections)[0]> = {
  parameters: childrenSource(
    'ListBox',
    `{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>
      {section.name + ' and a long string for testing purposes'}
    </ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`,
  ),
  args: {
    items: optionsWithSections,
    children: section => (
      <ListBoxSection id={section.name}>
        <ListBoxHeader>
          {section.name + ' and a long string for testing purposes'}
        </ListBoxHeader>
        <Collection items={section.children}>
          {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
        </Collection>
      </ListBoxSection>
    ),
  },
}

/**
 * Use `<Text slot='label'>` and `<Text slot='description'>` to add a
 * description to an option. The label is used as the option's `textValue`.
 */
export const TextSlots: Story = {
  args: {
    items: undefined,
    selectionMode: 'single',
    defaultSelectedKeys: ['apple'],
    children: (
      <>
        <ListBoxItem id='apple'>
          <Text slot='label'>Äpple</Text>
          <Text slot='description'>Sött och krispigt</Text>
        </ListBoxItem>
        <ListBoxItem id='lemon'>
          <Text slot='label'>Citron</Text>
          <Text slot='description'>Surt och saftigt</Text>
        </ListBoxItem>
        <ListBoxItem
          id='durian'
          isDisabled
        >
          <Text slot='label'>Durian</Text>
          <Text slot='description'>Slut i lager</Text>
        </ListBoxItem>
      </>
    ),
  },
}

/** The checkboxes stay aligned with a label and description */
export const TextSlotsMultiple: Story = {
  args: {
    ...TextSlots.args,
    selectionMode: 'multiple',
    defaultSelectedKeys: ['apple', 'lemon'],
  },
}

export const NotVirtualized: Story = {
  tags: ['!autodocs', '!snapshot'],
  args: {
    virtualized: false,
  },
  render: args => (
    <ListBox<Fruit>
      {...args}
      items={undefined}
    >
      <ListBoxSection>
        <ListBoxHeader>Sektion 1</ListBoxHeader>
        <ListBoxItem id='item-1'>Item 1</ListBoxItem>
        <ListBoxItem id='item-2'>Item 2</ListBoxItem>
      </ListBoxSection>
    </ListBox>
  ),
}
