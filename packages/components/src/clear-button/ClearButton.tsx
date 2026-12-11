'use client'

import { Button, type ButtonProps } from '../button'
import { X } from 'lucide-react'

export const ClearButton = (props: ButtonProps) => {
  return (
    <Button
      variant='icon'
      slot={null}
      {...props}
    >
      <X
        size={20}
        aria-hidden
      />
    </Button>
  )
}
