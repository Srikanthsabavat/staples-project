import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import renderer from 'react-test-renderer'
import { NotificationBubble } from './NotificationBubble'

const { getByTestId, getByRole, getByText } = screen

describe('NotificationBubble', () => {
  it('Renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <NotificationBubble
        variant={defaultProps.variant[0]}
        textSize={defaultProps.textSize}
        showCloseBtn={defaultProps.showCloseBtn}
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('Should render without required prop', () => {
    render(
      <NotificationBubble
        data-testid={defaultProps.testId}
        variant={defaultProps.variant[0]}
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    expect(getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('axe-core: NotificationBubble', async () => {
    const { container } = render(
      <NotificationBubble
        data-testid={defaultProps.testId}
        variant={defaultProps.variant[0]}
        showCloseBtn
      >
        {defaultProps.children}
      </NotificationBubble>
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it("Close button should trigger 'closeHandler' onClick", async () => {
    const closeHandler = jest.fn()
    render(
      <NotificationBubble
        variant={defaultProps.variant[0]}
        data-testid={defaultProps.testId}
        showCloseBtn={!defaultProps.showCloseBtn}
        onClose={closeHandler}
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    const button = getByRole('button')
    await userEvent.click(button)
    expect(closeHandler).toHaveBeenCalled()
    expect(closeHandler).toHaveBeenCalledTimes(1)
  })

  it('Render Notification with text color', () => {
    render(
      <NotificationBubble
        data-testid={defaultProps.testId}
        variant="info"
        textColor={defaultProps.textColor}
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    const element = getByTestId(defaultProps.testId)
    expect(element).toHaveStyle('color: #000000')
  })
  it('Render Notification with noBorder', () => {
    render(
      <NotificationBubble
        data-testid={defaultProps.testId}
        variant="info"
        noBorder
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    const element = getByTestId(defaultProps.testId)
    expect(element).toHaveStyle('border: 0')
  })
  it('style: uses the danger border color for failure notifications', () => {
    render(
      <NotificationBubble
        data-testid={defaultProps.testId}
        variant="failure"
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle('border-color: #B60609')
  })
  it('Render Notification with animation', () => {
    render(
      <NotificationBubble
        data-testid={defaultProps.testId}
        variant="info"
        textColor={defaultProps.textColor}
        isAnimate={true}
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    const element = getByRole('alert')
    expect(element).toHaveStyle('max-height: 0px;')
    expect(element).toHaveStyle('transition: max-height 1s')
  })
  it('Render Notification with textSize', () => {
    render(
      <NotificationBubble
        data-testid={defaultProps.testId}
        variant="info"
        textSize={defaultProps.textSize}
      >
        {defaultProps.children}
      </NotificationBubble>
    )
    const element = getByText(/notification example/i)
    expect(element).toHaveStyle('font-size: 14px')
  })
})

// Constants
const defaultProps = {
  variant: ['info', 'success', 'warning', 'failure'],
  textSize: 'md',
  children: 'Notification Example',
  showCloseBtn: false,
  testId: 'notification',
  textColor: 'color_text_primary',
  isCustomIcon: true,
}
