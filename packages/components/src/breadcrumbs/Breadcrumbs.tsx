import {
  Breadcrumbs as AriaBreadcrumbs,
  type BreadcrumbsProps as AriaBreadcrumbsProps,
} from 'react-aria-components'
import clsx from '../utils/clsx'
import styles from './Breadcrumbs.module.css'

export type BreadcrumbsProps<T> = AriaBreadcrumbsProps<T>

export const Breadcrumbs = <T extends object>({
  className,
  ...rest
}: BreadcrumbsProps<T>) => {
  return (
    <AriaBreadcrumbs
      className={clsx(styles.container, className)}
      // React Aria marks every breadcrumb as disabled, the current one
      // included, so only the list can tell a disabled trail apart
      data-disabled={rest.isDisabled || undefined}
      {...rest}
    />
  )
}
