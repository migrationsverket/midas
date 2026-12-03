import { useMemo, useRef, type ReactElement, type ReactNode } from 'react'
import {
  Breadcrumbs as AriaBreadcrumbs,
  type BreadcrumbsProps as AriaBreadcrumbsProps,
} from 'react-aria-components'
import { Ellipsis } from 'lucide-react'
import { Button } from '../button'
import { Menu, MenuPopover, MenuTrigger } from '../menu'
import clsx from '../utils/clsx'
import { useLocalizedStringFormatter } from '../utils/intl'
import { Breadcrumb } from './Breadcrumb'
import { BreadcrumbsOverflowContext } from './BreadcrumbsOverflowContext'
import messages from './intl/translations.json'
import styles from './Breadcrumbs.module.css'
import { useDoesNotFit } from './useDoesNotFit'

export interface BreadcrumbsProps<T> extends AriaBreadcrumbsProps<T> {
  /**
   * Collapses the breadcrumbs according to the guidelines: when there are more than four `items`,
   * or when they don't fit on one line, every breadcrumb except the first and the last is collapsed
   * into a menu. Requires `items` and a render function as children.
   * @default false
   */
  collapseOverflow?: boolean
  /**
   * Custom rendering of a collapsed item in the overflow menu. Receives the same item as the
   * children render function and must return a `MenuItem`. Only needed when the breadcrumbs don't
   * set `href` on `Breadcrumb`, for example when using `Link` with `as`. When omitted, the children
   * render function is used and each `Breadcrumb` with an `href` becomes a `MenuItem` linking there.
   */
  renderOverflowItem?: (item: T) => ReactElement
}

// Collapse when there are more breadcrumbs than this, per the guidelines.
const COLLAPSE_THRESHOLD = 4

// Only collapse if there are more than 3 items in total
const MINIMUM_ITEMS = 3

const OVERFLOW_ID = '__midas-breadcrumbs-overflow__'

type OverflowEntry<T> = { [OVERFLOW_ID]: true; id: string; items: T[] }

const isOverflowEntry = <T,>(item: unknown): item is OverflowEntry<T> =>
  typeof item === 'object' && item !== null && OVERFLOW_ID in item

export const Breadcrumbs = <T extends object>({
  className,
  items,
  children,
  collapseOverflow = false,
  renderOverflowItem,
  onAction,
  isDisabled,
  ...rest
}: BreadcrumbsProps<T>) => {
  const strings = useLocalizedStringFormatter(messages)

  if (
    collapseOverflow &&
    (!items || typeof children !== 'function') &&
    process.env.NODE_ENV === 'development'
  ) {
    console.warn(
      'Breadcrumbs: collapseOverflow only works together with items and a render function as children.',
    )
  }

  const allItems = useMemo(
    () => (items ? Array.from(items) : undefined),
    [items],
  )

  const canCollapse =
    collapseOverflow &&
    typeof children === 'function' &&
    !!allItems &&
    allItems.length > MINIMUM_ITEMS

  const exceedsThreshold = canCollapse && allItems.length > COLLAPSE_THRESHOLD

  // Only measure when the item count alone doesn't already collapse the breadcrumbs
  const shouldMeasure = canCollapse && !exceedsThreshold
  const listRef = useRef<HTMLOListElement>(null)
  const measureRef = useRef<HTMLOListElement>(null)
  const doesNotFit = useDoesNotFit(listRef, measureRef, shouldMeasure)

  const isCollapsed = exceedsThreshold || (shouldMeasure && doesNotFit)

  const displayItems = useMemo(() => {
    if (!allItems || !isCollapsed) return allItems

    const overflow: OverflowEntry<T> = {
      [OVERFLOW_ID]: true,
      id: OVERFLOW_ID,
      items: allItems.slice(1, -1),
    }

    return [allItems[0], overflow, allItems[allItems.length - 1]]
  }, [allItems, isCollapsed])

  const renderItem = (item: T | OverflowEntry<T>): ReactNode => {
    if (isOverflowEntry<T>(item)) {
      return (
        <Breadcrumb id={item.id}>
          <MenuTrigger>
            <Button
              aria-label={strings.format('moreBreadcrumbs')}
              variant='icon'
              size='medium'
              isDisabled={isDisabled}
            >
              <Ellipsis />
            </Button>
            <MenuPopover>
              <BreadcrumbsOverflowContext.Provider value>
                <Menu
                  items={item.items}
                  onAction={onAction}
                >
                  {renderOverflowItem ?? (children as (item: T) => ReactNode)}
                </Menu>
              </BreadcrumbsOverflowContext.Provider>
            </MenuPopover>
          </MenuTrigger>
        </Breadcrumb>
      )
    }

    return typeof children === 'function' ? children(item as T) : null
  }

  return (
    <>
      <AriaBreadcrumbs
        ref={listRef}
        className={clsx(
          styles.container,
          collapseOverflow && styles.fullWidth,
          className,
        )}
        // React Aria marks every breadcrumb as disabled, the current one
        // included, so only the list can tell a disabled trail apart
        data-disabled={isDisabled || undefined}
        items={displayItems as Iterable<T> | undefined}
        onAction={onAction}
        isDisabled={isDisabled}
        {...rest}
      >
        {typeof children === 'function' ? renderItem : children}
      </AriaBreadcrumbs>
      {shouldMeasure ? (
        // Hidden, non-wrapping copy of the full list, used to measure the width it needs
        <div
          aria-hidden
          inert
          className={styles.measure}
        >
          <AriaBreadcrumbs
            ref={measureRef}
            className={clsx(styles.container, className)}
            items={allItems}
          >
            {children}
          </AriaBreadcrumbs>
        </div>
      ) : null}
    </>
  )
}
