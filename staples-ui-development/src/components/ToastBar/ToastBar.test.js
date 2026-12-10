import { render, screen } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { ToastBar } from './ToastBar'

describe('ToastBar', () => {
  const { getByTestId, getByText, getByRole } = screen

  it('Renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <ToastBar
        data-testid={defaultProps.testId}
        {...defaultProps}
      >
        {defaultProps.children}
      </ToastBar>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: ToastBar', async () => {
    const { container } = render(
      <ToastBar
        ariaLabel="Toast notification"
        data-testid={defaultProps.testId}
        {...defaultProps}
      >
        {defaultProps.children}
      </ToastBar>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('Component renders without any error', () => {
    render(
      <ToastBar
        data-testid={defaultProps.testId}
        {...defaultProps}
      >
        {defaultProps.children}
      </ToastBar>
    )
    expect(getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('Render the text given as child', () => {
    render(<ToastBar {...defaultProps}>{defaultProps.children}</ToastBar>)
    expect(getByText(defaultProps.children).innerHTML).toBe(
      defaultProps.children
    )
  })

  it('Render component with secondLineMsg ', () => {
    render(
      <ToastBar
        {...defaultProps}
        secondLineMsg="second line text"
      >
        {defaultProps.children}
      </ToastBar>
    )
    expect(getByText('second line text')).toBeInTheDocument()
  })

  it('Icon color check with default variant success', () => {
    render(
      <ToastBar
        data-testid={defaultProps.testId}
        {...defaultProps}
      >
        {defaultProps.children}
      </ToastBar>
    )
    const ele = getByTestId(defaultProps.testId)
    expect(ele.childNodes[0].childNodes[0].getAttribute('color')).toBe('color_icon_primary')
  })

  it('Info toast color check', () => {
    render(
      <ToastBar
        data-testid={defaultProps.testId}
        variant="info"
      >
        {defaultProps.children}
      </ToastBar>
    )
    const ele = getByTestId(defaultProps.testId)
    expect(ele.childNodes[0].childNodes[0].getAttribute('color')).toBe('color_icon_inverse')
  })

  it('Warning toast color check', () => {
    render(
      <ToastBar
        data-testid={defaultProps.testId}
        variant="warning"
      >
        {defaultProps.children}
      </ToastBar>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle(
      'background-color: #C4790F'
    )
  })

  it('Failure toast color check', () => {
    render(
      <ToastBar
        data-testid={defaultProps.testId}
        variant="failure"
      >
        {defaultProps.children}
      </ToastBar>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle(
      'background-color: #B60609'
    )
  })

  it('ada-functional: Render toastBar with aria-label', () => {
    const ariaLabel = 'custom aria-label'
    render(
      <ToastBar
        data-testid={defaultProps.testId}
        ariaLabel={ariaLabel}
      >
        {defaultProps.children}
      </ToastBar>
    )
    const ele = getByRole('alert')
    expect(ele).toHaveAttribute('aria-label', ariaLabel)
  })

})

// Constants
const defaultProps = {
  children: 'Toast Bar Example',
  testId: 'toastBar',
  delay: 4000,
  onClose: () => { },
  variant: 'success',
}
