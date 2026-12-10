import React from 'react'
import { Row, EditableRow } from '../Table.styles'

const TableRow = ({ children, onClick, moreOptions, isSelected }) => {
  if (moreOptions) {
    return (
      <EditableRow
        data-sui
        data-testid="edit-row"
        isSelected={isSelected}
        onClick={onClick}
      >
        {children}
      </EditableRow>
    )
  }
  return (
    <Row
      data-sui
      data-testid="row"
      isSelected={isSelected}
      onClick={onClick}
    >
      {children}
    </Row>
  )
}

export default TableRow
