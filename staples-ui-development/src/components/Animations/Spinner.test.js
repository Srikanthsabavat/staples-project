import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { ThemeProvider } from 'styled-components'
import { themes } from '../../styles/theme'
import { Spinner } from './Spinner'

describe('Spinner', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Spinner />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render component, without any props', () => {
    render(
      <Spinner data-testid={defaultProps.testId} />,
      global.container
    )
    const element = screen.getByTestId(defaultProps.testId)
    expect(element).toBeTruthy()
  })

  it('axe-core: Spinner', async () => {
    const { container } = render(
      <Spinner
        data-testid={defaultProps.testId}
        altText="Loading products"
      />
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it('should render small', () => {
    render(
      <Spinner data-testid={defaultProps.testId} />
    )
    const element = screen.getByTestId(defaultProps.testId)
    expect(element).toHaveStyle('width: 24px')
  })

  it('should render large when size is lg', () => {
    render(
      <Spinner
        data-testid={defaultProps.testId}
        size={defaultProps.size}
      />
    )
    const element = screen.getByTestId(defaultProps.testId)
    expect(element).toHaveStyle('width: 40px')
  })

  it('should render themed animation colors for SWS without requiring a color prop', () => {
    const themedSpinners = [
      { name: 'SWS', theme: themes.SWS, color: themes.SWS.components.spinner.brandcolor },
    ]

    themedSpinners.forEach(({ name, theme, color }) => {
      render(
        <ThemeProvider theme={theme}>
          <Spinner data-testid={`${name}-spinner`} />
        </ThemeProvider>
      )

      const injectedCSS = document.head.textContent.replace(/\s/g, '')
      const expectedColor = color.toLowerCase()

      expect(screen.getByTestId(`${name}-spinner`)).toHaveStyle('width: 24px')
      expect(injectedCSS.toLowerCase()).toContain(`conic-gradient(#ffffff30%,${expectedColor})`)
      expect(injectedCSS.toLowerCase()).toContain(`background:${expectedColor}`)
    })

    expect(document.head.textContent).not.toContain('undefined')
  })

  it('supports brand as the theme-aware color value', () => {
    render(
      <ThemeProvider theme={themes.SWS}>
        <Spinner
          color="brand"
          data-testid="brand-spinner"
        />
        <Spinner
          color="brand_primary"
          data-testid="brand-primary-spinner"
        />
      </ThemeProvider>
    )

    const injectedCSS = document.head.textContent.replace(/\s/g, '').toLowerCase()
    const expectedColor = themes.SWS.components.spinner.brandcolor.toLowerCase()

    expect(screen.getByTestId('brand-spinner')).toHaveStyle('width: 24px')
    expect(screen.getByTestId('brand-primary-spinner')).toHaveStyle('width: 24px')
    expect(injectedCSS).toContain(`conic-gradient(#ffffff30%,${expectedColor})`)
    expect(injectedCSS).toContain(`background:${expectedColor}`)
  })
})

// Constants 
const defaultProps = {
  testId: 'spintest1',
  size: 'lg',
}
