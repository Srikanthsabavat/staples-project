import { render, screen } from '@testing-library/react'
import React from 'react'
import '@testing-library/jest-dom'
import { ProductHighlight } from './ProductHighlight'

const DirectIcon = ({ color, size }) => <svg
  data-testid="direct-icon"
  data-color={color}
  data-size={size}
/>

describe('ProductHighlight Component', () => {
  it('axe-core: ProductHighlight', async () => {
    const { container } = render(
      <ProductHighlight
        name="cart"
        highlight={['Top', 'Bottom']}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  describe('Basic Rendering', () => {
    test('renders with required name prop', () => {
      const { container } = render(<ProductHighlight name="cart" />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with default props', () => {
      const { container } = render(<ProductHighlight name="star" />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders a caller-configured direct icon element instead of the legacy name', () => {
      render(<ProductHighlight
        icon={<DirectIcon
          color="color_blue_500"
          size={40}
        />}
        name="no-image"
      />)

      expect(screen.getByTestId('direct-icon')).toHaveAttribute('data-color', 'color_blue_500')
      expect(screen.getByTestId('direct-icon')).toHaveAttribute('data-size', '40')
    })
  })

  describe('Highlight Array Rendering', () => {
    test('renders with highlight[0] only', () => {
      render(<ProductHighlight
        name="cart"
        highlight={['Top Text', '']}
      />)
      expect(screen.getByText('Top Text')).toBeInTheDocument()
    })

    test('renders with highlight[1] only', () => {
      render(<ProductHighlight
        name="cart"
        highlight={['', 'Bottom Text']}
      />)
      expect(screen.getByText('Bottom Text')).toBeInTheDocument()
    })

    test('renders with both highlight values', () => {
      render(<ProductHighlight
        name="star"
        highlight={['Top', 'Bottom']}
      />)
      expect(screen.getByText('Top')).toBeInTheDocument()
      expect(screen.getByText('Bottom')).toBeInTheDocument()
    })

    test('renders with empty highlight (default)', () => {
      const { container } = render(<ProductHighlight name="search" />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Variant Prop', () => {
    test('renders vertical variant with both highlights', () => {
      render(<ProductHighlight
        name="cart"
        variant="vertical"
        highlight={['Top', 'Bottom']}
      />)
      expect(screen.getByText('Top')).toBeInTheDocument()
      expect(screen.getByText('Bottom')).toBeInTheDocument()
    })

    test('renders horizontal variant with both highlights', () => {
      render(<ProductHighlight
        name="star"
        variant="horizontal"
        highlight={['Left', 'Right']}
      />)
      expect(screen.getByText('Left')).toBeInTheDocument()
      expect(screen.getByText('Right')).toBeInTheDocument()
    })

    test('renders default vertical variant', () => {
      const { container } = render(<ProductHighlight name="search" />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('FontSize Prop', () => {
    test('renders fontSize sm on BottomLabel', () => {
      render(<ProductHighlight
        name="cart"
        fontSize="sm"
        highlight={['Top', 'Bottom']}
      />)
      expect(screen.getByText('Bottom')).toBeInTheDocument()
    })

    test('renders fontSize md on BottomLabel', () => {
      render(<ProductHighlight
        name="star"
        fontSize="md"
        highlight={['Top', 'Bottom']}
      />)
      expect(screen.getByText('Bottom')).toBeInTheDocument()
    })

    test('renders default fontSize (md)', () => {
      render(<ProductHighlight
        name="cart"
        highlight={['', 'Text']}
      />)
      expect(screen.getByText('Text')).toBeInTheDocument()
    })
  })

  describe('Color and Size Props', () => {
    test('renders with custom color', () => {
      const { container } = render(<ProductHighlight
        name="cart"
        color="color_red_600"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with custom textColor', () => {
      const { container } = render(<ProductHighlight
        name="star"
        textColor="color_gray_500"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with custom size', () => {
      const { container } = render(<ProductHighlight
        name="search"
        size={40}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('CustomCSS Prop', () => {
    test('renders with customCSS', () => {
      const { container } = render(<ProductHighlight
        name="cart"
        customCSS="margin: 10px;"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with null customCSS', () => {
      const { container } = render(<ProductHighlight
        name="filter"
        customCSS={null}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Prop Combinations', () => {
    test('renders with all props specified', () => {
      render(
        <ProductHighlight
          name="cart"
          color="color_blue_500"
          textColor="color_white"
          size={40}
          highlight={['New', 'Arrival']}
          variant="horizontal"
          fontSize="sm"
          customCSS="margin: 10px;"
        />
      )
      expect(screen.getByText('New')).toBeInTheDocument()
      expect(screen.getByText('Arrival')).toBeInTheDocument()
    })

    test('renders horizontal variant with fontSize sm', () => {
      render(
        <ProductHighlight
          name="search"
          highlight={['Top', 'Bottom']}
          fontSize="sm"
          variant="horizontal"
        />
      )
      expect(screen.getByText('Top')).toBeInTheDocument()
      expect(screen.getByText('Bottom')).toBeInTheDocument()
    })
  })
})
