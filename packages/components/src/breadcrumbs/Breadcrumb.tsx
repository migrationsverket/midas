import { useContext } from 'react'
import {
  Breadcrumb as AriaBreadcrumb,
  type BreadcrumbProps as AriaBreadcrumbProps,
} from 'react-aria-components'
import { Link } from '../link'
import { MenuItem } from '../menu'
import clsx from '../utils/clsx'
import { BreadcrumbsOverflowContext } from './BreadcrumbsOverflowContext'
import styles from './Breadcrumbs.module.css'

export interface BreadcrumbProps extends AriaBreadcrumbProps {
  /**
   * The URL the breadcrumb links to. When set, the children are rendered as a `Link`, and the
   * breadcrumb can be collapsed into the overflow menu of `Breadcrumbs` without `renderOverflowItem`.
   */
  href?: string
}

export const Breadcrumb = ({
  className,
  children,
  href,
  ...rest
}: BreadcrumbProps) => {
  const isInOverflowMenu = useContext(BreadcrumbsOverflowContext)

  if (isInOverflowMenu) {
    if (
      (!href || typeof children === 'function') &&
      process.env.NODE_ENV === 'development'
    ) {
      console.warn(
        'Breadcrumb: a collapsed breadcrumb needs an href prop and non-function children to be shown in the overflow menu. Set href on Breadcrumb, or pass renderOverflowItem to Breadcrumbs.',
      )
    }

    return (
      <MenuItem
        id={rest.id}
        href={href}
      >
        {typeof children === 'function' ? null : children}
      </MenuItem>
    )
  }

  return (
    <AriaBreadcrumb
      className={clsx(className)}
      {...rest}
    >
      {renderProps => {
        const showSeparator = !renderProps.isCurrent
        const content =
          typeof children === 'function' ? children(renderProps) : children

        return (
          <>
            {href ? <Link href={href}>{content}</Link> : content}
            {showSeparator ? (
              <span
                aria-hidden='true'
                className={styles.separator}
              >
                /
              </span>
            ) : null}
          </>
        )
      }}
    </AriaBreadcrumb>
  )
}
