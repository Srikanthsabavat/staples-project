import React from 'react'
import { FixedHeader, Header } from '../Table.styles'

const TableHeader = ({ children, isStickyHeader }) => {
  if (isStickyHeader) {
    return <FixedHeader
      data-sui
      data-testid="fixed-header"
    >{children}</FixedHeader>
  }
  return <Header
    data-sui
    data-testid="header"
  >{children}</Header>
}

export default TableHeader
