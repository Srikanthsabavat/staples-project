import { render, screen, cleanup, within } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { CustomBadge } from './CustomBadge'

describe('CustomBadge', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <CustomBadge
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        size={defaultProps.size}
        id={defaultProps.id}
      >
        {defaultProps.children}
      </CustomBadge>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without required prop', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.id}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    expect(screen.getByTestId(defaultProps.id)).toBeTruthy()
  })

  it('axe-core: CustomBadge', async () => {
    const { container } = render(
      <CustomBadge
        data-testid={defaultProps.id}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        size={defaultProps.size}
        title={defaultProps.title}
      >
        {defaultProps.children}
      </CustomBadge>
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it('font size is 14px for large size CustomBadge', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.id}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        size={defaultProps.size}
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    let ele = screen.getByText(defaultProps.children)
    expect(ele.style.getPropertyValue.toString('font-size: 14px'))
  })

  it('for outline lg size red color CustomBadge, color and background-color should be #cc00 and #fff respectively', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.id}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        size={defaultProps.size}
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    let ele = screen.getByText(defaultProps.children)
    expect(
      ele.style.getPropertyValue.toString(
        'color: #cc00 ; background-color: #fff'
      )
    )
  })

  it('font size is 12px for small size CustomBadge', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.id}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        size="sm"
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    let ele = screen.getByText(defaultProps.children)
    expect(ele.style.getPropertyValue.toString('font-size: 12px'))
  })

  it('for outline lg size red color CustomBadge, height should be 28px ', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.testId}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        size={defaultProps.size}
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    let ele = screen.getByText(defaultProps.children)
    expect(ele.style.getPropertyValue.toString('height:28px;'))
  })

  it('render the text given as child', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.testId}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    let ele = screen.getByTestId(defaultProps.testId)
    expect(within(ele).getByText(defaultProps.children).innerHTML).toBe(
      defaultProps.children
    )
  })

  it('ada-functional: render title and aria-label for CustomBadge', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.testId}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        title={defaultProps.title}
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    let ele = screen.getByTestId(defaultProps.testId)
    expect(ele.title).toBe(defaultProps.title)
    expect(ele.getAttribute('aria-label')).toBeTruthy()
  })

  it('ada-functional: should not render title and aria-label if we do not pass title in CustomBadge', () => {
    render(
      <CustomBadge
        data-testid={defaultProps.testId}
        badgeStyle={defaultProps.badgeStyle}
        color={defaultProps.color}
        removeAriaAttributes={defaultProps.removeAriaAttributes}
      >
        {defaultProps.children}
      </CustomBadge>,
      global.container
    )
    let ele = screen.getByTestId(defaultProps.testId)
    expect(ele.title).toBeFalsy()
    expect(ele.getAttribute('aria-label')).toBeFalsy()
  })
})

// Constants
const defaultProps = {
  children: 'Badges',
  testId: 'CustomBadge',
  title: 'test',
  size: 'lg',
  badgeStyle: 'outline',
  color: 'red',
  id: 'Badge',
}
