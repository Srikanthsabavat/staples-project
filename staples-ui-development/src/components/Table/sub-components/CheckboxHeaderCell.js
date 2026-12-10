import React from 'react'
import { StickyCheckboxHeader, CheckboxHeader } from '../Table.styles'

const CheckboxHeaderCell = ({ children, isStickyColumn }) => {
  if (isStickyColumn) {
    return <StickyCheckboxHeader
      data-sui
      data-testid="sticky-checkbox-header"
    >{children}</StickyCheckboxHeader>
  }
  return <CheckboxHeader
    data-sui
    data-testid="checkbox-header"
  >{children}</CheckboxHeader>
}

export default CheckboxHeaderCell
