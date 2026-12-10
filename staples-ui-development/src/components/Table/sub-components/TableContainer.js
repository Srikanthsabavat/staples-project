import React from 'react'
import { FixedContainer, Container, LessRowContainer } from '../Table.styles'

const TableContainer = ({ children, isStickyHeader, rowCount, moreOptions, tableRef, height }) => {
  if (isStickyHeader) {
    return <FixedContainer
      data-sui
      height={height}
      data-testid="fixed-container"
      ref={tableRef}
    >{children}</FixedContainer>
  }
  if (rowCount <= 5 && moreOptions) {
    return <LessRowContainer
      data-sui
      height={height}
      data-testid="container"
      ref={tableRef}
    >{children}</LessRowContainer>
  }
  return <Container
    data-sui
    height={height}
    data-testid="container"
    ref={tableRef}
  >{children}</Container>
}

export default TableContainer
