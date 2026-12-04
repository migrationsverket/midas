import { useLayoutEffect, useState, type RefObject } from 'react'

/**
 * Whether the full breadcrumb list would need more width than the visible list has.
 *
 * Compares the width of a hidden, non-wrapping copy of the full list (`measureRef`) with the
 * width of the visible list (`listRef`). Measuring the full list, rather than checking whether the
 * visible list wraps, keeps the result stable while the visible list is collapsed.
 */
export const useDoesNotFit = (
  listRef: RefObject<HTMLElement | null>,
  measureRef: RefObject<HTMLElement | null>,
  isEnabled: boolean,
) => {
  const [doesNotFit, setDoesNotFit] = useState(false)

  useLayoutEffect(() => {
    const list = listRef.current
    const measure = measureRef.current

    if (!isEnabled || !list || !measure) {
      setDoesNotFit(false)
      return
    }

    const update = () => {
      const available = list.getBoundingClientRect().width
      const needed = measure.getBoundingClientRect().width
      // Tolerate sub-pixel rounding differences
      setDoesNotFit(needed - available > 0.5)
    }

    update()

    // Observing the copy also catches its width changing, e.g. when web fonts finish loading
    const observer = new ResizeObserver(update)
    observer.observe(list)
    observer.observe(measure)

    return () => observer.disconnect()
  }, [isEnabled, listRef, measureRef])

  return doesNotFit
}
