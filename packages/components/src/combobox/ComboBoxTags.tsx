import { type RefObject, useContext } from 'react'
import { type Key, ComboBoxStateContext } from 'react-aria-components'
import { Tag, TagGroup, TagList } from '../tag'
import { useLocalizedStringFormatter } from '../utils/intl'
import type { SelectionMode } from '../common/types'
import messages from './intl/translations.json'
import styles from './ComboBox.module.css'

interface ComboBoxTagsProps {
  selectionMode?: SelectionMode
  isDisabled?: boolean
  isReadOnly?: boolean
  /** Gets focus when the last tag is removed */
  inputRef: RefObject<HTMLInputElement | null>
}

export const ComboBoxTags = ({
  selectionMode,
  isDisabled,
  isReadOnly,
  inputRef,
}: ComboBoxTagsProps) => {
  const strings = useLocalizedStringFormatter(messages)

  const state = useContext(ComboBoxStateContext)

  // React Aria passes a set because a tag list can have a selection of its
  // own, and then Delete removes every selected tag. This one sets no
  // selectionMode (so it's 'none'), so the set is always the one tag being
  // removed, and one tag goes at a time
  const handleRemove = (keys: Set<Key>) => {
    const isLastTag = state?.selectedItems.length === 1

    state?.selectionManager.toggleSelection(Array.from(keys)[0])

    // React Aria moves focus to the next tag, but the tag list goes away with
    // the last one, and focus would be left on the page. The input is where
    // the user carries on
    if (isLastTag) inputRef.current?.focus()
  }

  if (selectionMode !== 'multiple' || !state?.selectedItems.length) {
    return null
  }

  return (
    <TagGroup
      aria-label={strings.format('selectedItems')}
      // Without onRemove, React Aria doesn't remove tags from the keyboard
      onRemove={isDisabled || isReadOnly ? undefined : handleRemove}
      selectionBehavior='toggle'
      className={styles.tags}
    >
      <TagList
        items={state.selectedItems}
        className={styles.tags}
      >
        {item => (
          <Tag
            isDismissable={!isDisabled && !isReadOnly}
            id={item.key}
            isDisabled={isDisabled}
            key={item.key}
            textValue={item.textValue}
          >
            {item.textValue}
          </Tag>
        )}
      </TagList>
    </TagGroup>
  )
}
