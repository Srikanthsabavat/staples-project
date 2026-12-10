import React from 'react'
import { HeaderRow } from '../Table.styles'

const TableHeaderRow = ({ children }) => {
  return <HeaderRow data-sui>{children}</HeaderRow>
}

export default TableHeaderRow
