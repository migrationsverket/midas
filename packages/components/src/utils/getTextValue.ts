import { Children, Fragment, isValidElement, type ReactNode } from 'react'

/**
 * Derives a collection item's `textValue`, used for typeahead, filtering and
 * as the selected value in Select/ComboBox.
 *
 * Plain string children are used as-is. Otherwise the text of a child with
 * `slot='label'` is used, so items built from `<Text slot='label'>` and
 * `<Text slot='description'>` don't need an explicit `textValue`.
 */
export const getTextValue = (children: unknown): string | undefined => {
  if (typeof children === 'string') return children
  if (typeof children === 'function') return undefined

  for (const child of Children.toArray(children as ReactNode)) {
    if (!isValidElement<{ slot?: unknown; children?: unknown }>(child)) continue

    if (child.type === Fragment) {
      const text = getTextValue(child.props.children)
      if (text !== undefined) return text
      continue
    }

    const { slot, children: labelChildren } = child.props
    if (slot !== 'label') continue

    const text = Children.toArray(labelChildren as ReactNode)
    if (text.every(part => ['string', 'number'].includes(typeof part)))
      return text.join('')
  }

  return undefined
}
