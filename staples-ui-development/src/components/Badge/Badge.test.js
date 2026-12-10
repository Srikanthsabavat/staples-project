import { render, screen, cleanup, within } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Badge } from './Badge'

describe('Badge', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Badge
        type={defaultProps.type}
        size={defaultProps.size}
      >
        {defaultProps.children}
      </Badge>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Badge', async () => {
    const { container } = render(
      <Badge
        data-testid={defaultProps.testId}
        title={defaultProps.title}
        type={defaultProps.type}
      >
        {defaultProps.children}
      </Badge>
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it('should render without required prop', () => {
    render(
      <Badge
        data-testid={defaultProps.testId}
        type={defaultProps.type}
      >
        {defaultProps.children}
      </Badge>,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('font size is 12px for large size badge', () => {
    render(
      <Badge
        data-testid={defaultProps.testId}
        type={defaultProps.type}
        size={defaultProps.size}
      >
        {defaultProps.children}
      </Badge>,
      global.container
    )
    let ele = screen.getByText(defaultProps.children)
    expect(ele.style.getPropertyValue.toString('font-size: 12px'))
  })

  it('font size is 10px for small size badge', () => {
    render(
      <Badge
        data-testid={defaultProps.testId}
        type={defaultProps.type}
        size="sm"
      >
        {defaultProps.children}
      </Badge>,
      global.container
    )
    let ele = screen.getByText(defaultProps.children)
    expect(ele.style.getPropertyValue.toString('font-size: 10px'))
  })

  it('for product badge, color and backgroud color should be #c00 and #fff respectively', () => {
    render(
      <Badge
        data-testid={defaultProps.testId}
        type={defaultProps.type}
        size={defaultProps.size}
      >
        {defaultProps.children}
      </Badge>,
      global.container
    )
    let ele = screen.getByText(defaultProps.children)
    expect(ele.style.getPropertyValue.toString('color: #cc00 ; background-color: #fff'))
  })

  it('render the text given as child', () => {
    render(
      <Badge
        data-testid={defaultProps.testId}
        type={defaultProps.type}
      >
        {defaultProps.children}
      </Badge>,
      global.container
    )
    let ele = screen.getByTestId(defaultProps.testId)
    expect(within(ele).getByText(defaultProps.children).innerHTML).toBe(
      defaultProps.children
    )
  })

  it('ada-functional: render title and aria-label for badge', () => {
    render(
      <Badge
        data-testid={defaultProps.testId}
        type={defaultProps.type}
        title={defaultProps.title}
      >
        {defaultProps.children}
      </Badge>,
      global.container
    )
    let ele = screen.getByTestId(defaultProps.testId)
    expect(ele.title).toBe(defaultProps.title)
    expect(ele.getAttribute('aria-label')).toBeTruthy()
  })

  it('ada-functional: should not render title and aria-label if we do not pass title in badge', () => {
    render(
      <Badge
        data-testid={defaultProps.testId}
        type={defaultProps.type}
        removeAriaAttributes={defaultProps.removeAriaAttributes}
      >
        {defaultProps.children}
      </Badge>,
      global.container
    )
    let ele = screen.getByTestId(defaultProps.testId)
    expect(ele.title).toBeFalsy()
    expect(ele.getAttribute('aria-label')).toBeFalsy()
  })
})

// Constants
const defaultProps = {
  type: 'product',
  size: 'lg',
  children: 'Test',
  testId: 'badge',
  title: 'test',
}
