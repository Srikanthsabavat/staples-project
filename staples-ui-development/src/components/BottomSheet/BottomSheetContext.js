import React from 'react'

export const BottomSheetContext = React.createContext({
  close: () => {},
  onDragStart: () => {},
  onHeaderClick: () => {},
  isExpanded: false,
})
