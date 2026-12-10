import React from 'react'
import { Link } from '../../Link/Link'
import { StickyCell, TableCellContainer } from '../Table.styles'

const TableCell = ({ children, isStickyColumn, isLink, isSelected, hasBorder, selectable }) => {
  if (isLink) {
    if (isStickyColumn) {
      return (
        <StickyCell
          data-sui
          isSelected={isSelected}
          hasBorder={hasBorder}
          selectable={selectable}
        >
          <Link>{children}</Link>
        </StickyCell>
      )
    }
    return (
      <TableCellContainer
        data-sui
        hasBorder={hasBorder}
      >
        <Link>{children}</Link>
      </TableCellContainer>
    )
  } else {
    if (isStickyColumn) {
      return <StickyCell
        data-sui
        data-testid="sticky-cell"
        isSelected={isSelected}
        hasBorder={hasBorder}
        selectable={selectable}
      >{children}</StickyCell>
    }
    return <TableCellContainer
      data-sui
      hasBorder={hasBorder}
    >{children}</TableCellContainer>
  }
}

export default TableCell
