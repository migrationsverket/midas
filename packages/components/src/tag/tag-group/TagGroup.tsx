import { forwardRef } from 'react'
import {
  TagGroup as AriaTagGroup,
  TagGroupContext,
  useContextProps,
  type TagGroupProps,
} from 'react-aria-components'
import clsx from '../../utils/clsx'

export type { TagGroupProps }

export const TagGroup = forwardRef<HTMLDivElement, TagGroupProps>(
  (props, ref) => {
    const [{ className, children, ...rest }, mergedRef] = useContextProps(
      props,
      ref,
      TagGroupContext,
    )

    return (
      <AriaTagGroup
        className={clsx(className)}
        ref={mergedRef}
        {...rest}
      >
        {children}
      </AriaTagGroup>
    )
  },
)

TagGroup.displayName = 'TagGroup'
