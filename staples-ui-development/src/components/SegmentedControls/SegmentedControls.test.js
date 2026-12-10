import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'
import '@testing-library/jest-dom'
import SegmentedControls from './SegmentedControls'

// Mock the sub-components and dependencies
jest.mock('../../icons/mini-caret-right', () => ({
  __esModule: true,
  default: ({ size, 'alt-hidden': altHidden }) => (
    <div
      data-testid="icon"
      data-name="mini-caret-right"
      data-size={size}
      data-alt-hidden={altHidden}
    >
      mini-caret-right
    </div>
  ),
}))

jest.mock('./sub-components/SegmentedControlsItem', () => ({
  SegmentedControlsItem: ({ index, selectedIndex, onSelect, item, isStacked }) => (
    <button
      type="button"
      data-testid={`segmentedcontrols-item-${index}`}
      data-selected={index === selectedIndex}
      data-stacked={isStacked}
      onClick={() => onSelect && onSelect(index)}
    >
      {item.label}
    </button>
  ),
}))

jest.mock('./sub-components/SegmentedControlsItemSmall', () => ({
  SegmentedControlsMobileItem: ({ index, selectedIndex, onSelect, item, size }) => (
    <button
      type="button"
      data-testid={`segmentedcontrols-mobile-item-${index}`}
      data-selected={index === selectedIndex}
      data-size={size}
      onClick={() => onSelect && onSelect(index)}
    >
      {item.label}
    </button>
  ),
}))

jest.mock('../Modal/Modal', () => ({
  Modal: ({
    children,
    showModal,
    onClose,
    height,
    placement,
    hasCloseButton,
  }) =>
    showModal ? (
      <div
        data-testid="modal"
        data-height={height}
        data-placement={placement}
        data-has-close-button={hasCloseButton}
      >
        <button
          onClick={onClose}
          data-testid="modal-close"
        >
          Close
        </button>
        {children}
      </div>
    ) : null,
}))

// Mock Modal sub-components
jest.mock('../Modal/Modal', () => {
  const Modal = ({
    children,
    showModal,
    onClose,
    height,
    placement,
    hasCloseButton,
  }) =>
    showModal ? (
      <div
        data-testid="modal"
        data-height={height}
        data-placement={placement}
        data-has-close-button={hasCloseButton}
      >
        <button
          onClick={onClose}
          data-testid="modal-close"
        >
          Close
        </button>
        {children}
      </div>
    ) : null

  Modal.Header = ({ children }) => (
    <div data-testid="modal-header">{children}</div>
  )
  Modal.Body = ({ children }) => <div data-testid="modal-body">{children}</div>

  return { Modal }
})

// Mock styled components
jest.mock('./SegmentedControls.styles', () => {
  const React = require('react')

  return {
    SegmentedControlsContainer: ({ children }) => (
      <div data-testid="segmentedcontrols-container">{children}</div>
    ),
    SegmentedControlsMobileItemContainer: ({
      children,
      onClick,
      role,
      tabIndex,
      isStacked,
      isListItem,
    }) => (
      <button
        type="button"
        data-testid="segmentedcontrols-mobile-item-container"
        onClick={onClick}
        role={role}
        tabIndex={tabIndex}
        data-stacked={isStacked}
        data-list-item={isListItem}
      >
        {children}
      </button>
    ),
    TextContainer: ({ children }) => (
      <div data-testid="text-container">{children}</div>
    ),
    Label: ({ children, size }) => (
      <div
        data-testid="label"
        data-size={size}
      >
        {children}
      </div>
    ),
    SubLabel: ({ children, size }) => (
      <div
        data-testid="sub-label"
        data-size={size}
      >
        {children}
      </div>
    ),
    SegmentedControlsMobileContainer: ({ children, size }) => (
      <div
        data-testid="segmentedcontrols-mobile-container"
        data-size={size}
      >
        {children}
      </div>
    ),
    SlidingHighlight: (props) => <div
      data-testid="sliding-highlight"
      {...props}
    />,
    SegmentedControlsItemWrapper: React.forwardRef(({ children }, ref) => (
      <div ref={ref}>{children}</div>
    )),
  }
})

describe('SegmentedControls Component', () => {
  const mockItems = [
    { icon: <span>Icon1</span>, label: 'Item 1', subLabel: 'Sub 1' },
    { icon: <span>Icon2</span>, label: 'Item 2', subLabel: 'Sub 2' },
    { icon: <span>Icon3</span>, label: 'Item 3' },
  ]

  const mockOnSelect = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Desktop View (size="lg")', () => {
    it('renders desktop SegmentedControls container with items', () => {
      render(<SegmentedControls
        items={mockItems}
        size="lg"
      />)

      expect(screen.getByTestId('segmentedcontrols-container')).toBeInTheDocument()
      expect(screen.getByTestId('segmentedcontrols-item-0')).toBeInTheDocument()
      expect(screen.getByTestId('segmentedcontrols-item-1')).toBeInTheDocument()
      expect(screen.getByTestId('segmentedcontrols-item-2')).toBeInTheDocument()
    })

    it('passes correct props to SegmentedControlsItem components', () => {
      render(
        <SegmentedControls
          items={mockItems}
          size="lg"
          selectedIndex={1}
          onSelect={mockOnSelect}
          isStacked={true}
        />
      )

      const segmentedControlsItem1 = screen.getByTestId('segmentedcontrols-item-1')
      expect(segmentedControlsItem1).toHaveAttribute('data-selected', 'true')
      expect(segmentedControlsItem1).toHaveAttribute('data-stacked', 'true')
    })

    it('handles item selection in desktop view', () => {
      render(<SegmentedControls
        items={mockItems}
        size="lg"
        onSelect={mockOnSelect}
      />)

      fireEvent.click(screen.getByTestId('segmentedcontrols-item-1'))
      expect(mockOnSelect).toHaveBeenCalledWith(1)
    })
  })

  describe('Mobile View (size="xs")', () => {
    it.each([
      [undefined, 'What coupons would you like to view?'],
      ['Choose a delivery option', 'Choose a delivery option'],
    ])('functional: renders mobile modal title %s', (modalTitle, expectedTitle) => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        modalTitle={modalTitle}
      />)

      fireEvent.click(screen.getByTestId('segmentedcontrols-mobile-item-container'))

      expect(screen.getByTestId('modal-header')).toHaveTextContent(expectedTitle)
    })

    it('renders mobile SegmentedControls item container', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        selectedIndex={0}
      />)

      expect(
        screen.getByTestId('segmentedcontrols-mobile-item-container')
      ).toBeInTheDocument()
      expect(screen.getByTestId('text-container')).toBeInTheDocument()
      expect(screen.getByTestId('icon')).toBeInTheDocument()
    })

    it('displays selected item details in mobile view', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        selectedIndex={1}
      />)

      expect(screen.getByText('Item 2')).toBeInTheDocument()
      expect(screen.getByText('Sub 2')).toBeInTheDocument()
    })

    it('displays first item when selectedIndex is invalid', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        selectedIndex={99}
      />)

      expect(screen.getByText('Item 1')).toBeInTheDocument()
    })

    it('does not render subLabel when not provided', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        selectedIndex={2}
      />)

      expect(screen.getByText('Item 3')).toBeInTheDocument()
      expect(screen.queryByTestId('sub-label')).not.toBeInTheDocument()
    })

    it('opens modal when mobile item container is clicked', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
      />)

      fireEvent.click(screen.getByTestId('segmentedcontrols-mobile-item-container'))
      expect(screen.getByTestId('modal')).toBeInTheDocument()
    })

    it('renders modal with correct props', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
      />)

      fireEvent.click(screen.getByTestId('segmentedcontrols-mobile-item-container'))

      const modal = screen.getByTestId('modal')
      expect(modal).toHaveAttribute('data-height', 'auto')
      expect(modal).toHaveAttribute('data-placement', 'bottom')
      expect(modal).toHaveAttribute('data-has-close-button', 'true')
    })

    it('closes modal when close button is clicked', async () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
      />)

      // Open modal
      fireEvent.click(screen.getByTestId('segmentedcontrols-mobile-item-container'))
      expect(screen.getByTestId('modal')).toBeInTheDocument()

      // Close modal
      fireEvent.click(screen.getByTestId('modal-close'))

      await waitFor(() => {
        expect(screen.queryByTestId('modal')).not.toBeInTheDocument()
      })
    })

    it('renders mobile items in modal', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
      />)

      fireEvent.click(screen.getByTestId('segmentedcontrols-mobile-item-container'))

      expect(screen.getByTestId('segmentedcontrols-mobile-item-0')).toBeInTheDocument()
      expect(screen.getByTestId('segmentedcontrols-mobile-item-1')).toBeInTheDocument()
      expect(screen.getByTestId('segmentedcontrols-mobile-item-2')).toBeInTheDocument()
    })

    it('handles selection in mobile modal and closes modal', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        onSelect={mockOnSelect}
      />)

      // Open modal
      fireEvent.click(screen.getByTestId('segmentedcontrols-mobile-item-container'))

      // Select item
      fireEvent.click(screen.getByTestId('segmentedcontrols-mobile-item-1'))

      expect(mockOnSelect).toHaveBeenCalledWith(1)
      expect(screen.queryByTestId('modal')).not.toBeInTheDocument()
    })
  })

  describe('Item Filtering', () => {
    it('filters out items without labels', () => {
      const itemsWithInvalid = [
        { label: 'Valid Item 1' },
        null,
        { icon: <span>Icon</span>, label: '' },
        { label: 'Valid Item 2' },
        undefined,
      ]

      render(<SegmentedControls
        items={itemsWithInvalid}
        size="lg"
      />)

      expect(screen.getByTestId('segmentedcontrols-item-0')).toBeInTheDocument()
      expect(screen.getByTestId('segmentedcontrols-item-1')).toBeInTheDocument()
      expect(screen.queryByTestId('segmentedcontrols-item-2')).not.toBeInTheDocument()
    })
  })

  describe('Props and Default Values', () => {
    it('uses default props when not provided', () => {
      render(<SegmentedControls items={mockItems} />)

      // Should render desktop view (default size is 'lg')
      expect(screen.getByTestId('segmentedcontrols-container')).toBeInTheDocument()
    })

    it('handles missing onSelect prop', () => {
      render(<SegmentedControls
        items={mockItems}
        size="lg"
      />)

      // Should not throw error when clicking without onSelect
      fireEvent.click(screen.getByTestId('segmentedcontrols-item-0'))
      expect(mockOnSelect).not.toHaveBeenCalled()
    })

    it('passes isStacked prop correctly', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        isStacked={true}
      />)

      const container = screen.getByTestId('segmentedcontrols-mobile-item-container')
      expect(container).toHaveAttribute('data-stacked', 'true')
    })
  })

  describe('Accessibility', () => {
    it('ada-functional: sets correct accessibility attributes for mobile container', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
      />)

      const container = screen.getByTestId('segmentedcontrols-mobile-item-container')
      expect(container).toHaveAttribute('role', 'button')
      expect(container).toHaveAttribute('tabIndex', '0')
    })

    it('renders icon with correct alt-hidden attribute', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
      />)

      const icon = screen.getByTestId('icon')
      expect(icon).toHaveAttribute('data-alt-hidden', 'true')
      expect(icon).toHaveAttribute('data-name', 'mini-caret-right')
      expect(icon).toHaveAttribute('data-size', '24')
    })
  })

  describe('Edge Cases', () => {
    it('handles empty items array', () => {
      render(<SegmentedControls
        items={[]}
        size="lg"
      />)

      expect(screen.getByTestId('segmentedcontrols-container')).toBeInTheDocument()
      expect(screen.queryByTestId('segmentedcontrols-item-0')).not.toBeInTheDocument()
      // Assert that no item elements are rendered
      expect(screen.queryAllByTestId(/segmentedcontrols-item-/).length).toBe(0)
    })

    it('handles selectedIndex out of bounds', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        selectedIndex={99}
      />)

      // Should fall back to first item
      expect(screen.getByText('Item 1')).toBeInTheDocument()
    })

    it('handles negative selectedIndex', () => {
      render(<SegmentedControls
        items={mockItems}
        size="xs"
        selectedIndex={-1}
      />)

      // Should fall back to first item
      expect(screen.getByText('Item 1')).toBeInTheDocument()
    })
  })
})
