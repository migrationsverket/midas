import { Switch } from '@midas-ds/components'
import React from 'react'

export const ControlledExample = () => {
  const [isSelected, setIsSelected] = React.useState(false)

  return (
    <Switch
      isSelected={isSelected}
      onChange={setIsSelected}
    >
      Jag godkänner villkoren
    </Switch>
  )
}
