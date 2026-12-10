import React from 'react'
import { StickyToggleBox, ToggleBox } from '../Table.styles'

const ToggleCell = ({ children, isStickyColumn, isSelected }) => {
  if (isStickyColumn) {
    return <StickyToggleBox
      data-sui
      data-testid="sticky-column"
      isSelected={isSelected}
    >{children}</StickyToggleBox>
  }
  return <ToggleBox
    data-sui
    data-testid="column"
  >{children}</ToggleBox>
}

export default ToggleCell
