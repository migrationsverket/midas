import type { Meta, StoryObj } from '@storybook/react-vite'
import { RunOptions } from 'axe-core'
import { options, optionsWithSections } from '@midas-ds/test-utils'
import { useState } from 'react'
import { Collection, type Key } from '../aria'
import { Select } from './Select'
import { ListBoxHeader, ListBoxItem, ListBoxSection } from '../list-box'
import { childrenSource } from '../utils/childrenSource'
import { Text } from '../text'
import type { SelectionMode } from '../common/types'

type Story<
  T extends object = Item,
  M extends SelectionMode = 'single',
> = StoryObj<typeof Select<T, M>>

type Item = (typeof options)[0]
type Section = (typeof optionsWithSections)[0]

export default {
  component: Select,
  title: 'Components/Select',
  tags: ['autodocs'],
  parameters: childrenSource(
    'Select',
    '{item => <ListBoxItem {...item}>{item.name}</ListBoxItem>}',
  ),
  args: {
    children: item => <ListBoxItem {...item}>{item.name}</ListBoxItem>,
    description: 'Description',
    isDisabled: false,
    isSelectableAll: false,
    label: 'Label',
    items: options,
    placeholder: 'Select an option',
    selectionMode: 'single',
    showTags: false,
    errorPosition: 'top',
    size: 'large',
  },
} satisfies Meta<typeof Select<Item>>

/**
 * Snapshot-only copy of a story with the list open, since the visual tests
 * don't click the trigger. The screenshot is cropped to the story's own
 * element, so it's made tall enough for the list. Spread it into a story that
 * sets `tags: ['!dev', '!autodocs']` itself, to hide it from the sidebar and
 * docs: Storybook reads tags statically from the story object, so tags set by a
 * helper are ignored
 */
const open = <T extends object, M extends SelectionMode>(
  story: Story<T, M>,
): Story<T, M> => ({
  ...story,
  args: { ...story.args, defaultOpen: true },
  decorators: [
    Story => (
      <div style={{ minHeight: '30rem' }}>
        <Story />
      </div>
    ),
  ],
})

export const StaticItems: Story = {
  args: {
    label: 'label',
    description: 'static',
    children: (
      <>
        <ListBoxItem>Hello</ListBoxItem>
        <ListBoxItem>Goodbye</ListBoxItem>
      </>
    ),
  },
}

export const Primary: Story = {}

export const DefaultValue: Story<Item, 'multiple'> = {
  args: {
    description: 'Kiwi and ananas are pre-selected',
    defaultValue: ['kiwi', 'ananas'],
    selectionMode: 'multiple',
  },
}

/** Fills the width in a container that sizes to its content, like a row of
 * filters, the same way as the other fields */
export const SingleInFlexRow: Story = {
  args: {
    description: undefined,
    defaultValue: 'apelsin',
  },
  decorators: [
    Story => (
      <div style={{ display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
}

/** Fills the width in a container that sizes to its content, like a row of
 * filters, the same way as the other fields */
export const MultipleInFlexRow: Story<Item, 'multiple'> = {
  args: {
    description: undefined,
    defaultValue: ['kiwi', 'ananas'],
    selectionMode: 'multiple',
  },
  decorators: [
    Story => (
      <div style={{ display: 'flex' }}>
        <Story />
      </div>
    ),
  ],
}

export const AllKeysSelected: Story<Item, 'multiple'> = {
  args: {
    selectionMode: 'multiple',
    description: 'All options are selected',
    defaultValue: options.map(({ id }) => id),
  },
}

export const Disabled: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Avoid using disabled',
      },
    },
    a11y: {
      context: 'body',
      config: {
        rules: [
          {
            // Dont check for color contrast on disabled elements
            id: 'color-contrast',
            enabled: false,
          },
        ],
      },
      options: {
        rules: {
          'color-contrast': { enabled: false },
        },
      } satisfies RunOptions,
    },
  },
  args: {
    isDisabled: true,
  },
}

export const DisabledOption: Story = {
  args: {
    description: 'Kiwi is disabled',
    disabledKeys: ['kiwi'],
  },
}

export const Invalid: Story = {
  args: {
    isInvalid: true,
    errorMessage: 'Error msg',
  },
}

export const WithTags: Story<Item, 'multiple'> = {
  args: {
    selectionMode: 'multiple',
    showTags: true,
    defaultValue: ['ananas', 'kiwi'],
  },
}

export const SelectAllEnabled: Story<Item, 'multiple'> = {
  args: {
    selectionMode: 'multiple',
    isSelectableAll: true,
  },
}

export const SelectAllEnabledWithSections: Story<Item, 'multiple'> = {
  args: {
    selectionMode: 'multiple',
    isSelectableAll: true,
    disabledKeys: ['Banana'],
    children: (
      <>
        <ListBoxSection>
          <ListBoxHeader>Fruit</ListBoxHeader>
          <ListBoxItem id='Apple'>Apple</ListBoxItem>
          <ListBoxItem id='Banana'>Banana</ListBoxItem>
        </ListBoxSection>
        <ListBoxSection>
          <ListBoxHeader>Vegetables</ListBoxHeader>
          <ListBoxItem id='Cabbage'>Cabbage</ListBoxItem>
          <ListBoxItem id='Broccoli'>Broccoli</ListBoxItem>
        </ListBoxSection>
      </>
    ),
  },
}

export const SelectAllEnabledWithPreselectedDisabledItem: Story<
  Item,
  'multiple'
> = {
  args: {
    ...SelectAllEnabledWithSections.args,
    defaultValue: ['Banana'],
  },
}

export const DS872: Story = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    ...Primary.args,
    selectionMode: 'single',
    label: 'Ärende',
    placeholder: 'Välj ärende',
  },
  render: args => {
    const [selectedKey, setSelectedKey] = useState<Key | null>(null)

    return (
      <Select
        {...args}
        value={selectedKey}
        onChange={setSelectedKey}
        items={[
          { id: '12', name: 'tolv' },
          { id: '1', name: 'ett' },
          { id: '2', name: 'två' },
        ]}
      />
    )
  },
}

export const StaticSections: Story = {
  args: {
    children: (
      <>
        <ListBoxSection>
          <ListBoxHeader>Fruit</ListBoxHeader>
          <ListBoxItem id='Apple'>Apple</ListBoxItem>
          <ListBoxItem id='Banana'>Banana</ListBoxItem>
        </ListBoxSection>
        <ListBoxSection>
          <ListBoxHeader>Vegetables</ListBoxHeader>
          <ListBoxItem id='Cabbage'>Cabbage</ListBoxItem>
          <ListBoxItem id='Broccoli'>Broccoli</ListBoxItem>
        </ListBoxSection>
      </>
    ),
  },
}

export const NotVirtualized: Story = {
  tags: ['!autodocs', '!snapshot'],
  args: {
    ...StaticSections.args,
    listBoxProps: { virtualized: false },
  },
}

export const DynamicSections: Story<Section> = {
  parameters: childrenSource(
    'Select',
    `{section => (
  <ListBoxSection id={section.name}>
    <ListBoxHeader>{section.name}</ListBoxHeader>
    <Collection items={section.children}>
      {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
    </Collection>
  </ListBoxSection>
)}`,
  ),
  args: {
    ...Primary.args,
    items: optionsWithSections,
    children: section => (
      <ListBoxSection id={section.name}>
        <ListBoxHeader>{section.name}</ListBoxHeader>
        <Collection items={section.children}>
          {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
        </Collection>
      </ListBoxSection>
    ),
  },
}

export const WithHelpPopover: Story = {
  args: {
    popover: {
      children:
        'An assistive text that helps the user understand the field better.',
      'aria-label': 'Mer information',
    },
  },
}

export const RequiredMultipleWithTags: Story<Item, 'multiple'> = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'multiple',
    isRequired: true,
    showTags: true,
    errorMessage: 'Obligatoriskt fält',
    defaultValue: ['ananas', 'kiwi'],
  },
  render: args => (
    <form onSubmit={e => e.preventDefault()}>
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
  ),
}

export const RequiredMultipleWithClearAll: Story<Item, 'multiple'> = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'multiple',
    isRequired: true,
    errorMessage: 'Obligatoriskt fält',
    defaultValue: ['ananas', 'kiwi'],
  },
  render: args => (
    <form onSubmit={e => e.preventDefault()}>
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
  ),
}

export const RequiredMultipleSelectAll: Story<Item, 'multiple'> = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'multiple',
    isSelectableAll: true,
    isRequired: true,
  },
  render: args => (
    <form
      onSubmit={e => {
        e.preventDefault()
      }}
    >
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
  ),
}

export const RequiredSingleSelect: Story = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    selectionMode: 'single',
    isRequired: true,
  },
  render: args => (
    <form
      onSubmit={e => {
        e.preventDefault()
      }}
    >
      <Select {...args} />
      <button type='submit'>submit</button>
    </form>
  ),
}

export const LongWords: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    label: 'Long words',
    description: 'just for test',
    children: (
      <>
        <ListBoxItem>JavaScript&shy;Select&shy;Component</ListBoxItem>
        <ListBoxItem>
          En lång mening utan några långa ord, bara mellanslag
        </ListBoxItem>
        <ListBoxItem>
          En lång mening med ett jättelångt ord:
          pneumonoultramicroscopicsilicovolcanoconiosis
        </ListBoxItem>
        <ListBoxItem>
          In an extraordinary demonstration of interdisciplinary collaboration,
          the hypermetropolitan university's neurophysiological research
          consortium unveiled a revolutionary apparatus designed to facilitate
          intercommunicational synchronization between artificially intelligent
          entities and biologically conscious organisms. The device, operating
          through electroencephalographic transmodulation and algorithmic
          contextualization, promises unprecedented advancements in cognitive
          enhancement, neuroplastic rehabilitation, and computational
          linguistics. Such an innovation, while theoretically transformative,
          also precipitates multifaceted bioethical deliberations concerning
          technopsychological autonomy and the potential dehumanization of
          consciousness through overmechanization.
        </ListBoxItem>
      </>
    ),
  },
}

/**
 * Use `<Text slot='label'>` and `<Text slot='description'>` to add a
 * description to an option. The label is used as the option's `textValue`.
 */
export const TextSlots: Story = {
  args: {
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

export const PrimaryOpen: Story = {
  ...open(Primary),
  tags: ['!dev', '!autodocs'],
}

export const DefaultValueOpen: Story<Item, 'multiple'> = {
  ...open(DefaultValue),
  tags: ['!dev', '!autodocs'],
}

export const DisabledOptionOpen: Story = {
  ...open(DisabledOption),
  tags: ['!dev', '!autodocs'],
}

export const SelectAllEnabledOpen: Story<Item, 'multiple'> = {
  ...open(SelectAllEnabled),
  tags: ['!dev', '!autodocs'],
}

export const SelectAllEnabledWithPreselectedDisabledItemOpen: Story<
  Item,
  'multiple'
> = {
  ...open(SelectAllEnabledWithPreselectedDisabledItem),
  tags: ['!dev', '!autodocs'],
}

export const StaticSectionsOpen: Story = {
  ...open(StaticSections),
  tags: ['!dev', '!autodocs'],
}

export const LongWordsOpen: Story = {
  ...open(LongWords),
  tags: ['!dev', '!autodocs'],
}

export const TextSlotsOpen: Story = {
  ...open(TextSlots),
  tags: ['!dev', '!autodocs'],
}

export const TextSlotsMultiple: Story<Item, 'multiple'> = {
  args: {
    children: TextSlots.args?.children,
    selectionMode: 'multiple',
    defaultValue: ['apple', 'lemon'],
  },
}

export const TextSlotsMultipleOpen: Story<Item, 'multiple'> = {
  ...open(TextSlotsMultiple),
  tags: ['!dev', '!autodocs'],
}

/** Shown on the components index in the docs, hidden from Storybook */
export const Preview: Story = {
  tags: ['!dev', '!autodocs', '!snapshot'],
  args: {
    label: 'Språk',
    placeholder: 'Välj språk',
    description: 'Du kan ändra det senare',
  },
}
