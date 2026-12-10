import { render, fireEvent, screen } from '@testing-library/react'
import React from 'react'
import { BottomSheetContext } from '../BottomSheetContext'
import Header from './Header'

describe('Header', () => {
  const closeMock = jest.fn()
  const dragStartMock = jest.fn()
  const headerClickMock = jest.fn()

  const renderHeader = (props = {}) =>
    render(
      <BottomSheetContext.Provider
        value={{ close: closeMock, onDragStart: dragStartMock, onHeaderClick: headerClickMock, isExpanded: false }}
      >
        <Header
          {...props}
          id="test-sheet"
        >
          <h2>Header Title</h2>
        </Header>
      </BottomSheetContext.Provider>
    )

  beforeEach(() => {
    closeMock.mockClear()
    dragStartMock.mockClear()
    headerClickMock.mockClear()
  })

  it('renders header with children', () => {
    renderHeader()
    expect(screen.getByText('Header Title')).toBeInTheDocument()
    expect(screen.getByTestId('bottomsheet-header')).toBeInTheDocument()
  })

  it('axe-core: BottomSheet Header', async () => {
    const { container } = renderHeader()

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('applies customCSS', () => {
    renderHeader({ customCSS: 'background: red;' })
    expect(screen.getByTestId('bottomsheet-header')).toHaveStyle('background: red;')
  })

  it('calls onDragStart on mouse down', () => {
    renderHeader()
    fireEvent.mouseDown(screen.getByTestId('bottomsheet-header'))
    expect(dragStartMock).toHaveBeenCalled()
  })

  it('calls onHeaderClick on click', () => {
    renderHeader()
    fireEvent.click(screen.getByTestId('bottomsheet-header'))
    expect(headerClickMock).toHaveBeenCalled()
  })

  it('calls close when close button is clicked', () => {
    renderHeader()
    fireEvent.click(screen.getByLabelText('dialog, close'))
    expect(closeMock).toHaveBeenCalled()
  })

  it('ada-functional: calls onHeaderClick on drag handle keydown (enter)', () => {
    renderHeader()
    const dragHandle = screen.getByTestId('drag-handle')
    fireEvent.keyDown(dragHandle, { key: 'Enter', keyCode: 13 })
    expect(headerClickMock).toHaveBeenCalled()
  })
  
  it('ada-functional: calls onHeaderClick on drag handle keydown (space)', () => {
    renderHeader()
    const dragHandle = screen.getByTestId('drag-handle')
    fireEvent.keyDown(dragHandle, { key: ' ', keyCode: 32 })
    expect(headerClickMock).toHaveBeenCalled()
  })

})
