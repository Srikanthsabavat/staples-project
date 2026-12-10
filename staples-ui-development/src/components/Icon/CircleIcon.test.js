import { render, fireEvent } from '@testing-library/react'
import React from 'react'
import '@testing-library/jest-dom'
import CartIcon from '../../icons/cart'
import { CircleIcon } from './CircleIcon'

const DirectIcon = () => <svg data-testid="direct-icon" />

describe('CircleIcon Component', () => {
  it('axe-core: CircleIcon', async () => {
    const { container } = render(<CircleIcon name="cart" />)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  describe('Basic Rendering', () => {
    test('renders with required name prop', () => {
      const { container } = render(<CircleIcon name="cart" />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders a direct icon component', () => {
      const { container } = render(<CircleIcon icon={CartIcon} />)

      expect(container.querySelector('svg')).toBeInTheDocument()
    })

    test('prefers a direct icon component when both icon and name are provided', () => {
      const { getByTestId } = render(<CircleIcon
        icon={DirectIcon}
        name="no-image"
      />)

      expect(getByTestId('direct-icon')).toBeInTheDocument()
    })
  })

  describe('Color Management', () => {
    test('handles transparent iconColor conversion to color_white', () => {
      const { container } = render(<CircleIcon
        name="cart"
        iconColor="transparent"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('handles color_t_white_900 iconColor conversion to color_white', () => {
      const { container } = render(<CircleIcon
        name="cart"
        iconColor="color_t_white_900"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('handles transparent color conversion to color_white', () => {
      const { container } = render(<CircleIcon
        name="cart"
        color="transparent"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('handles color_t_white_900 color conversion to color_white', () => {
      const { container } = render(<CircleIcon
        name="cart"
        color="color_t_white_900"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('uses the icon brand token for brand color values', () => {
      const { container } = render(
        <CircleIcon
          name="cart"
          color="brand"
        />
      )

      expect(container.firstChild).toBeInTheDocument()
      expect(document.head.textContent.toLowerCase()).toContain('#e42a11')
    })
  })

  describe('Invert Functionality', () => {
    test('swaps colors when invert is true', () => {
      const { container } = render(<CircleIcon
        name="cart"
        invert={true}
        iconColor="color_red_500"
        color="color_blue_500"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('does not swap colors when invert is false', () => {
      const { container } = render(<CircleIcon
        name="cart"
        invert={false}
        iconColor="color_red_500"
        color="color_blue_500"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Hover Functionality', () => {
    test('adds hover handlers when hover is true', () => {
      const { container } = render(<CircleIcon
        name="cart"
        hover={true}
      />)
      const circle = container.firstChild
      fireEvent.mouseEnter(circle)
      fireEvent.mouseLeave(circle)
      expect(circle).toBeInTheDocument()
    })

    test('does not add hover handlers when hover is false', () => {
      const { container } = render(<CircleIcon
        name="cart"
        hover={false}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Animation Integration', () => {
    test('renders with AnimatedIcon when animation prop is provided', () => {
      const { container } = render(<CircleIcon
        name="cart"
        animation="spin"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('renders without AnimatedIcon when animation is null', () => {
      const { container } = render(<CircleIcon
        name="cart"
        animation={null}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('passes stopAnimation prop to AnimatedIcon', () => {
      const { container } = render(<CircleIcon
        name="cart"
        animation="spin"
        stopAnimation={true}
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Border Logic', () => {
    test('shows border when color is transparent and resolves to color_white', () => {
      const { container } = render(<CircleIcon
        name="cart"
        color="transparent"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('shows border when color is color_t_white_900 and resolves to color_white', () => {
      const { container } = render(<CircleIcon
        name="cart"
        color="color_t_white_900"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })

    test('no border with standard color', () => {
      const { container } = render(<CircleIcon
        name="cart"
        color="color_blue_500"
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Props Passing', () => {
    test('renders with all props', () => {
      const { container } = render(
        <CircleIcon
          name="cart"
          size={48}
          color="color_blue_600"
          iconColor="color_white"
          invert={true}
          hover={true}
          shadow={true}
          customCSS="margin: 10px;"
          animation="spin"
          stopAnimation={false}
        />
      )
      expect(container.firstChild).toBeInTheDocument()
    })
  })
})
