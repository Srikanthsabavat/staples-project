import React from 'react'
import { StickyCheckbox, Checkbox } from '../Table.styles'

const CheckboxCell = ({ children, isStickyColumn, isSelected }) => {
  if (isStickyColumn) {
    return <StickyCheckbox
      data-sui
      data-testid="sticky-column"
      isSelected={isSelected}
    >{children}</StickyCheckbox>
  }
  return <Checkbox
    data-sui
    data-testid="column"
  >{children}</Checkbox>
}

export default CheckboxCell
