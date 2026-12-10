import React from 'react'
import { StickyHeaderCell, HeaderCell } from '../Table.styles'

const TableHeaderCell = ({ children, onClick, isStickyColumn, selectable, tabIndex, isActionColumn, onKeyDown, scope }) => {
  if (isStickyColumn) {
    return <StickyHeaderCell
      data-sui
      onKeyDown={onKeyDown}
      data-testid="fixed-cell"
      onClick={onClick}
      selectable={selectable}
      tabIndex={tabIndex}
      isActionColumn={isActionColumn}
      scope={scope}
    >{children}</StickyHeaderCell>
  }
  return <HeaderCell
    data-sui
    onKeyDown={onKeyDown}
    data-testid="header-cell"
    onClick={onClick}
    tabIndex={tabIndex}
    isActionColumn={isActionColumn}
    scope={scope}
  >{children}</HeaderCell>
}

export default TableHeaderCell
