import React from 'react'
import { StickyToggleHeader, ToggleHeader } from '../Table.styles'

const ToggleHeaderCell = ({ children, isStickyColumn, scope }) => {
  if (isStickyColumn) {
    return <StickyToggleHeader
      data-sui
      data-testid="sticky-checkbox-header"
      scope={scope}
    >{children}</StickyToggleHeader>
  }
  return <ToggleHeader
    data-sui
    data-testid="checkbox-header"
    scope={scope}
  >{children}</ToggleHeader>
}

export default ToggleHeaderCell
