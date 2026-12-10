import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { ThemeProvider } from 'styled-components'
import AccountIcon from '../../icons/account'
import { themes } from '../../styles/theme'
import { Icon } from './Icon'

describe('Icon', () => {
  afterEach(() => {
    cleanup()
  })
  it('axe-core: Icon', async () => {
    const { container } = render(
      <Icon
        name="account"
        size={50}
        color="color_icon_primary"
        data-testid="test-icon"
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders the matching direct icon module', () => {
    render(<AccountIcon
      size={50}
      color="color_icon_primary"
      data-testid="direct-test-icon"
    />)
    expect(screen.getByTestId('direct-test-icon').nodeName).toBe('svg')
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Icon
        name="account"
        size={50}
        color="color_icon_primary"
        data-testid="test-icon"
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  describe('Icon Type Rendering Logic', () => {
    it('renders normal SVG icon from validIcons', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon.nodeName).toBe('svg')
      expect(icon).toHaveAttribute('viewBox')
    })

    it('renders number icon with NumberWrapper', () => {
      render(<Icon
        name="number"
        data-testid="icon-test"
      >4.5</Icon>)
      const wrapper = screen.getByTestId('icon-test')
      expect(wrapper.nodeName).toBe('DIV')
      expect(wrapper).toHaveTextContent('4.5')
      expect(screen.getByLabelText('average rating: 4.5')).toBeInTheDocument()
    })

    it('renders special/double icon', () => {
      const { container } = render(<Icon name="delivery-truck" />)
      expect(container.firstChild).toBeInTheDocument()
    })

    it('renders fallback no-image icon for unrecognized icon', () => {
      const { container } = render(<Icon name="nonexistent-icon-xyz" />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('Size Prop', () => {
    it('renders with default size (40)', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toHaveAttribute('height', '40px')
      expect(icon).toHaveAttribute('width', '40px')
    })

    it('renders with custom size as number', () => {
      render(<Icon
        name="account"
        size={24}
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toHaveAttribute('height', '24px')
      expect(icon).toHaveAttribute('width', '24px')
    })

    it('renders with custom size as string', () => {
      render(<Icon
        name="account"
        size="32"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toHaveAttribute('height', '32px')
      expect(icon).toHaveAttribute('width', '32px')
    })
  })

  describe('Animation Conditional Rendering', () => {
    it('renders without AnimatedIcon wrapper when animation is null', () => {
      render(<Icon
        name="account"
        animation={null}
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toBeInTheDocument()
    })

    it('renders with AnimatedIcon wrapper when animation is provided', () => {
      render(<Icon
        name="account"
        animation="spin"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toBeInTheDocument()
    })

    it('renders with spin animation', () => {
      render(<Icon
        name="account"
        animation="spin"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })

    it('renders with pulse animation', () => {
      render(<Icon
        name="account"
        animation="pulse"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })

    it('renders with shake animation', () => {
      render(<Icon
        name="account"
        animation="shake"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })

    it('renders with bounce animation', () => {
      render(<Icon
        name="account"
        animation="bounce"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })

    it('renders with stopAnimation prop', () => {
      render(<Icon
        name="account"
        animation="spin"
        stopAnimation={true}
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })
  })

  describe('Props Passing via ...rest', () => {
    it('passes data-testid through ...rest', () => {
      render(<Icon
        name="account"
        data-testid="custom-id"
      />)
      expect(screen.getByTestId('custom-id')).toBeInTheDocument()
    })

    it('passes className through ...rest', () => {
      render(<Icon
        name="account"
        className="custom-class"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toHaveClass('custom-class')
    })

    it('passes id through ...rest', () => {
      render(<Icon
        name="account"
        id="custom-id"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toHaveAttribute('id', 'custom-id')
    })
  })

  describe('Block Prop', () => {
    it('renders with block prop', () => {
      render(<Icon
        name="account"
        block
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })

    it('renders with block=false (default)', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })
  })

  describe('Color Prop', () => {
    it('renders with default color', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })

    it('renders with custom color', () => {
      render(<Icon
        name="account"
        color="color_icon_brand"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toBeInTheDocument()
    })

    it('renders single-user-check with dynamic stroke color and fixed color variant', () => {
      const { rerender } = render(<Icon
        name="single-user-check"
        color="color_blue_500"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test').querySelector('path')).toHaveAttribute('stroke', '#086DD2')

      rerender(<Icon
        name="single-user-check"
        color="color_icon_brand"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test').querySelector('path')).toHaveAttribute('stroke', '#E42A11')

      rerender(<Icon
        name="single-user-check-color"
        color="color_blue_500"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test').querySelectorAll('path')[2]).toHaveAttribute('stroke', '#048103')

      rerender(<Icon
        name="single-user-check-color"
        color="color_icon_brand"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test').querySelectorAll('path')[2]).toHaveAttribute('stroke', '#048103')
    })

    it.each(['brand', 'brand_primary', 'color_icon_brand'])(
      'style: swaps the %s color when the theme changes',
      (color) => {
        expect(themes.default.tokens.color_icon_brand).not.toBe(themes.SWS.tokens.color_icon_brand)

        const { rerender } = render(
          <ThemeProvider theme={themes.default}>
            <Icon
              name="single-user-check"
              color={color}
              data-testid="icon-test"
            />
          </ThemeProvider>
        )
        expect(screen.getByTestId('icon-test').querySelector('path')).toHaveAttribute(
          'stroke',
          themes.default.tokens.color_icon_brand
        )

        rerender(
          <ThemeProvider theme={themes.SWS}>
            <Icon
              name="single-user-check"
              color={color}
              data-testid="icon-test"
            />
          </ThemeProvider>
        )
        expect(screen.getByTestId('icon-test').querySelector('path')).toHaveAttribute(
          'stroke',
          themes.SWS.tokens.color_icon_brand
        )
      }
    )
  })

  describe('Disabled Prop (for DoubleIcon)', () => {
    it('renders with disabled prop', () => {
      const { container } = render(<Icon
        name="delivery-truck"
        disabled
      />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  describe('SVG Attributes', () => {
    it('has focusable=false attribute', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toHaveAttribute('focusable', 'false')
    })

    it('ada-functional: has aria-hidden attribute', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      expect(icon).toHaveAttribute('aria-hidden')
    })

    it('ada-functional: renders as a named image when title is provided', () => {
      render(<Icon
        name="account"
        title="Account profile"
        data-testid="icon-test"
      />)
      const icon = screen.getByRole('img', { name: 'Account profile' })
      expect(icon).toBe(screen.getByTestId('icon-test'))
      expect(icon).not.toHaveAttribute('aria-hidden')
      expect(screen.getByTitle('Account profile')).toBeInTheDocument()
    })

    it('ada-functional: labels composed icons when title is provided', () => {
      render(<Icon
        name="delivery-truck"
        title="Delivery truck"
        data-testid="icon-test"
      />)
      const icon = screen.getByRole('img', { name: 'Delivery truck' })
      expect(icon).toBe(screen.getByTestId('icon-test'))
    })

    it('renders g element with fillRule evenodd', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      const gElement = icon.querySelector('g')
      expect(gElement).toHaveAttribute('fill-rule', 'evenodd')
    })

    it('renders path elements inside g', () => {
      render(<Icon
        name="account"
        data-testid="icon-test"
      />)
      const icon = screen.getByTestId('icon-test')
      const paths = icon.querySelectorAll('g path')
      expect(paths.length).toBeGreaterThan(0)
    })
  })

  describe('Number Icon Children Variations', () => {
    it('renders number icon with integer', () => {
      render(<Icon
        name="number"
        data-testid="icon-test"
      >5</Icon>)
      expect(screen.getByTestId('icon-test')).toHaveTextContent('5')
    })

    it('renders number icon with decimal', () => {
      render(<Icon
        name="number"
        data-testid="icon-test"
      >3.7</Icon>)
      expect(screen.getByTestId('icon-test')).toHaveTextContent('3.7')
    })

    it('renders number icon with zero (default)', () => {
      render(<Icon
        name="number"
        data-testid="icon-test"
      />)
      expect(screen.getByTestId('icon-test')).toHaveTextContent('0')
    })
  })
})
