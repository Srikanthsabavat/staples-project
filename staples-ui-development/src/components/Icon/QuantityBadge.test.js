import { render, screen } from '@testing-library/react'
import React from 'react'
import '@testing-library/jest-dom'
import { QuantityBadge } from './QuantityBadge'

const DirectIcon = ({ animation, color, size }) => <svg
  data-testid="direct-icon"
  data-animation={animation}
  data-color={color}
  data-size={size}
/>

describe('QuantityBadge Component', () => {
  it('axe-core: QuantityBadge', async () => {
    const { container } = render(
      <QuantityBadge
        name="cart"
        children="5"
        ariaLabel="Cart Badge"
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  describe('Basic Rendering', () => {
    test('renders with required name prop', () => {
      render(<QuantityBadge name="cart" />)
      const container = screen.getByLabelText('Quantity Badge')
      expect(container).toBeInTheDocument()
    })

    test('renders with default children (0)', () => {
      render(<QuantityBadge name="bell" />)
      expect(screen.getByText('0')).toBeInTheDocument()
    })

    test('renders with custom children', () => {
      render(<QuantityBadge
        name="cart"
        children="5"
      />)
      expect(screen.getByText('5')).toBeInTheDocument()
    })

    test('renders a caller-configured direct icon element instead of the legacy name', () => {
      render(<QuantityBadge
        icon={<DirectIcon
          animation="spin"
          color="color_white"
          size={24}
        />}
        name="no-image"
      />)

      expect(screen.getByTestId('direct-icon')).toHaveAttribute('data-animation', 'spin')
      expect(screen.getByTestId('direct-icon')).toHaveAttribute('data-color', 'color_white')
      expect(screen.getByTestId('direct-icon')).toHaveAttribute('data-size', '24')
    })
  })

  describe('Children Prop - Dot Mode', () => {
    test('renders as dot when children is empty string', () => {
      const { container } = render(<QuantityBadge
        name="bell"
        children=""
      />)
      const badge = container.querySelector('[aria-hidden="true"]')
      expect(badge).toBeInTheDocument()
    })

    test('renders number when children has value', () => {
      render(<QuantityBadge
        name="cart"
        children="10"
      />)
      expect(screen.getByText('10')).toBeInTheDocument()
    })

    test('renders with children="99+"', () => {
      render(<QuantityBadge
        name="bell"
        children="99+"
      />)
      expect(screen.getByText('99+')).toBeInTheDocument()
    })
  })

  describe('Size Prop - Icon Size Logic', () => {
    test('renders sm size with icon size 20', () => {
      const { container } = render(<QuantityBadge
        name="cart"
        size="sm"
      />)
      const svg = container.querySelector('svg')
      expect(svg).toHaveAttribute('height', '20px')
      expect(svg).toHaveAttribute('width', '20px')
    })

    test('renders md size with icon size 24', () => {
      const { container } = render(<QuantityBadge
        name="bell"
        size="md"
      />)
      const svg = container.querySelector('svg')
      expect(svg).toHaveAttribute('height', '24px')
      expect(svg).toHaveAttribute('width', '24px')
    })

    test('renders default size (sm) with icon size 20', () => {
      const { container } = render(<QuantityBadge name="cart" />)
      const svg = container.querySelector('svg')
      expect(svg).toHaveAttribute('height', '20px')
    })
  })

  describe('Animation Prop - Conditional Rendering', () => {
    test('renders without animation (default)', () => {
      const { container } = render(<QuantityBadge name="cart" />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with spin animation', () => {
      const { container } = render(<QuantityBadge
        name="loading"
        animation="spin"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with pulse animation', () => {
      const { container } = render(<QuantityBadge
        name="bell"
        animation="pulse"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with shake animation', () => {
      const { container } = render(<QuantityBadge
        name="alert"
        animation="shake"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with bounce animation', () => {
      const { container } = render(<QuantityBadge
        name="notification"
        animation="bounce"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with animation and stopAnimation', () => {
      const { container } = render(<QuantityBadge
        name="cart"
        animation="spin"
        stopAnimation={true}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with animation=null (no AnimatedIcon)', () => {
      const { container } = render(<QuantityBadge
        name="cart"
        animation={null}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Color Props', () => {
    test('renders with custom badge color', () => {
      const { container } = render(<QuantityBadge
        name="cart"
        color="color_blue_500"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with custom icon color', () => {
      const { container } = render(<QuantityBadge
        name="bell"
        iconColor="color_gray_500"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with default colors', () => {
      const { container } = render(<QuantityBadge name="cart" />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Accessibility - AriaLabel', () => {
    test('renders with custom ariaLabel', () => {
      render(<QuantityBadge
        name="cart"
        ariaLabel="Shopping Cart Items"
      />)
      expect(screen.getByLabelText('Shopping Cart Items')).toBeInTheDocument()
    })

    test('renders with default ariaLabel', () => {
      render(<QuantityBadge name="bell" />)
      expect(screen.getByLabelText('Quantity Badge')).toBeInTheDocument()
    })
  })

  describe('CustomCSS Prop', () => {
    test('renders with customCSS', () => {
      const { container } = render(<QuantityBadge
        name="cart"
        customCSS="margin: 10px;"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders with null customCSS (default)', () => {
      const { container } = render(<QuantityBadge
        name="bell"
        customCSS={null}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Prop Combinations', () => {
    test('renders with all props specified', () => {
      render(
        <QuantityBadge
          name="cart"
          children="12"
          color="color_blue_600"
          size="md"
          iconColor="color_white"
          customCSS="padding: 5px;"
          ariaLabel="Cart Badge"
          animation="pulse"
          stopAnimation={false}
        />
      )
      expect(screen.getByText('12')).toBeInTheDocument()
      expect(screen.getByLabelText('Cart Badge')).toBeInTheDocument()
    })

    test('renders dot mode with md size and animation', () => {
      const { container } = render(
        <QuantityBadge
          name="bell"
          children=""
          size="md"
          animation="shake"
        />
      )
      const svg = container.querySelector('svg')
      expect(svg).toHaveAttribute('height', '24px')
    })

    test('renders with children, size sm, and custom colors', () => {
      render(
        <QuantityBadge
          name="cart"
          children="5"
          size="sm"
          color="color_green_500"
          iconColor="color_black"
        />
      )
      expect(screen.getByText('5')).toBeInTheDocument()
    })
  })
})
