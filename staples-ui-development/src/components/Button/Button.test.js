import { render, screen, fireEvent } from '@testing-library/react'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import DiscountIcon from '../../icons/15percentoff'
import { Button } from './Button'

const { getByText, getByTestId } = screen
describe('Button', () => {
  it('functional: places numeric-named direct icons after the label for right icon placement', () => {
    render(<Button iconPosition="right"><DiscountIcon data-testid="discount-icon" />Discount</Button>)
    const button = screen.getByRole('button', { name: 'Discount' })
    expect(button.lastElementChild).toBe(screen.getByTestId('discount-icon'))
    expect(button.firstElementChild).toHaveTextContent('Discount')
  })

  it('Renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Button
        name={defaultProps.name}
        color={defaultProps.color}
        size={defaultProps.size}
      >
        {defaultProps.text}
      </Button>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Button', async () => {
    const { container } = render(
      <Button
        onClickHandler={jest.fn()}
        id='test-button'
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </Button>
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it('Accepts and triggers onClickHandler', () => {
    const callback = jest.fn()
    render(
      <Button
        onClickHandler={callback}
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByText('test button')
    fireEvent.click(button)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: Triggers onClickHandler on enter key press', () => {
    const callback = jest.fn()
    render(
      <Button
        onClickHandler={callback}
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByText('test button')
    fireEvent.click(button, { key: 'Enter', keyCode: 13 })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: Triggers on keypress of button', () => {
    const callback = jest.fn()
    render(
      <Button
        onClickHandler={callback}
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </Button>
    )
    const buttonKeyPress = getByText('test button')
    fireEvent.keyDown(buttonKeyPress, { key: 'Enter', keyCode: 13 })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  // Commented out - selected background-color style no longer applied to Button component
  // it('Render component with selected prop', () => {
  //   render(
  //     <Button data-testid={defaultProps.testId} selected>
  //       {defaultProps.text}
  //     </Button>
  //   )
  //   const button = getByTestId(defaultProps.testId)
  //   expect(button).toHaveStyle(`background-color: rgb(224, 247, 226)`)
  // })
  it('Render component with disabled prop', () => {
    const callback = jest.fn()
    render(
      <Button
        onClickHandler={callback}
        data-testid={defaultProps.testId}
        disabled
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveAttribute('aria-disabled', 'true')
    expectStyledDeclaration(button, 'background-color:#DDDDDD')
    fireEvent.click(button)
    expect(callback).not.toHaveBeenCalled()
  })
  it('Render component with size (sm) prop', () => {
    render(
      <Button
        data-testid={defaultProps.testId}
        size="sm"
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveStyle('padding: 8px 20px')
  })
  it('Render component with label prop', () => {
    render(
      <Button
        data-testid={defaultProps.testId}
        label="first name"
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveAttribute('aria-label', 'first name')
  })
  it('Render component with variant (primary) prop', () => {
    render(
      <Button
        data-testid={defaultProps.testId}
        variant="primary"
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveStyle('border: none')
  })
  it('Render component with variant (secondary) prop', () => {
    render(
      <Button
        data-testid={defaultProps.testId}
        variant="secondary"
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expectStyledDeclaration(button, 'border:1px solid #969696')
  })
  it('Render component with variant (text) prop', () => {
    render(
      <Button
        data-testid={defaultProps.testId}
        variant="text"
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveStyle('background-color: ButtonFace')
  })

  it('Render component with variant (reward) prop', () => {
    render(
      <Button
        data-testid={defaultProps.testId}
        variant="reward"
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveStyle('border: none')
  })

  it('Render component with variant (easyRewards) prop', () => {
    render(
      <Button
        data-testid={defaultProps.testId}
        variant="easyRewards"
      >
        {defaultProps.text}
      </Button>
    )
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveStyle('background: rgb(91 0 105)')
  })
  
  it('ada-functional: Render component ref with focus', () => {
    const ref = React.createRef()
    render(
      <Button
        ref={ref}
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </Button>
    )
    act(() => ref.current.focus())
    const button = getByTestId(defaultProps.testId)
    expect(button).toHaveFocus()
  })
})

const expectStyledDeclaration = (element, declaration) => {
  const normalizedDeclaration = declaration.replace(/\s/g, '')
  const classSelectors = Array.from(element.classList, (className) => `.${className}`)
  const hasMatchingRule = Array.from(document.styleSheets).some((styleSheet) =>
    Array.from(styleSheet.cssRules).some((rule) =>
      rule.selectorText &&
      classSelectors.some((selector) => rule.selectorText.includes(selector)) &&
      rule.cssText.replace(/\s/g, '').includes(normalizedDeclaration)
    )
  )

  expect(hasMatchingRule).toBe(true)
}

// Constants
const defaultProps = {
  text: 'test button',
  disabled: false,
  variant: 'primary',
  testId: 'button',
  enterKey: true,
}
