import React from 'react'
import { ActionItem, StickyCellMoreAction } from '../Table.styles'
import Menu from './Menu'
import TableCell from './TableCell'

const TableEditCell = ({
  children,
  row,
  onClickHandler,
  isBottomRow,
  showEdit,
  showDelete,
  showCopy,
  showMore,
  keyIndex,
  rowIndex,
}) => {
  return (
    <>
      <TableCell key={keyIndex}>{children}</TableCell>

      <StickyCellMoreAction
        data-sui
        data-testid="sticky-cell"
      >
        <ActionItem>
          <Menu
            row={row}
            onClickHandler={onClickHandler}
            isBottomRow={isBottomRow}
            showEdit={showEdit}
            showDelete={showDelete}
            showCopy={showCopy}
            showMore={showMore}
            rowIndex={rowIndex}
          />
        </ActionItem>
      </StickyCellMoreAction>
    </>
  )
}

export default TableEditCell
