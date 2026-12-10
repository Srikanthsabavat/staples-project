import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { TextArea } from './TextArea'

describe('TextArea', () => {
  const { getByText, getByLabelText } = screen

  it('axe-core: TextArea', async () => {
    const { container } = render(
      <TextArea
        ariaLabel="Order notes"
        data-testid={defaultProps.testId}
        label="Notes"
      >
        {defaultProps.text}
      </TextArea>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: character count is exposed as a named status', () => {
    render(
      <TextArea
        label="Notes"
        maxLength={100}
      />
    )

    const textAreaInput = screen.getByRole('textbox', { name: 'Notes' })
    expect(
      screen.getByRole('status', { name: 'characters to 0 / 100 text' })
    ).toBeInTheDocument()

    fireEvent.change(textAreaInput, { target: { value: 'Notes' } })

    expect(
      screen.getByRole('status', { name: 'characters to 5 / 100 text' })
    ).toBeInTheDocument()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <TextArea {...defaultProps}>TextArea Example</TextArea>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('fired close button callback', () => {
    const callback = jest.fn()
    render(
      <TextArea
        clearClickHandler={callback}
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </TextArea>
    )
    const button = getByLabelText('Clear text area value')
    fireEvent.click(button)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('It should allow to be in the input when the value is changed', () => {
    render(
      <TextArea
        data-testid={defaultProps.testId}
        ariaLabel="textArea"
      >
        {defaultProps.text}
      </TextArea>
    )

    const textAreaInput = getByLabelText('textArea')

    fireEvent.change(textAreaInput, { target: { value: '23' } })
    expect(textAreaInput.value).toBe('23')
  })

  it('fired onBlur callback', () => {
    const callback = jest.fn()
    render(
      <TextArea
        data-testid={defaultProps.testId}
        onBlur={callback}
        ariaLabel="textArea"
      >
        {defaultProps.text}
      </TextArea>
    )

    const textAreaInput = getByLabelText('textArea')
    fireEvent.blur(textAreaInput)
  })

  it('Render textArea with disabled prop', () => {
    render(
      <TextArea
        data-testid={defaultProps.testId}
        ariaLabel="textArea"
        disabled
      >
        {defaultProps.text}
      </TextArea>
    )
    expectStyledDeclaration(
      getByLabelText('textArea'),
      'background:#F3F3F3'
    )
    expectStyledDeclaration(
      getByLabelText('textArea'),
      'color:#BCBCBC'
    )
  })

  it('Render textArea with isRequired prop', () => {
    render(
      <TextArea
        data-testid={defaultProps.testId}
        ariaLabel="textArea"
        isRequired
      >
        {defaultProps.text}
      </TextArea>
    )
    expect(getByLabelText('textArea')).toHaveAttribute('aria-required', 'true')
  })

  it('Render textArea with label prop', () => {
    render(
      <TextArea
        data-testid={defaultProps.testId}
        ariaLabel="textArea"
        label="text area label"
      >
        {defaultProps.text}
      </TextArea>
    )
    expect(getByText('text area label')).toBeInTheDocument()
  })

  it('Render textArea with errorMsg prop', () => {
    render(
      <TextArea
        data-testid={defaultProps.testId}
        ariaLabel="textArea"
        errorMsg="text area label error message"
      >
        {defaultProps.text}
      </TextArea>
    )
    expect(getByText('text area label error message')).toBeInTheDocument()
    // expect(getByLabelText('textArea')).toHaveStyle('border: 1px solid #c00')
  })

  it('Render textArea with maxLength prop', () => {
    render(
      <TextArea
        data-testid={defaultProps.testId}
        ariaLabel="textArea"
        maxLength={100}
      >
        {defaultProps.text}
      </TextArea>
    )
    const textAreaInput = getByLabelText('textArea')
    expect(textAreaInput).toHaveAttribute('maxlength', '100')

    fireEvent.change(textAreaInput, {
      target: {
        value:
          'By clicking the button below, you acknowledge that you have read and agree with the organizations policies that govern the usage of the Internet for this type of content. You will be periodically asked to acknowledge this statement for continued access to this kind of web page.',
      },
    })
    expect(textAreaInput.value.length).toBe(100)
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

const defaultProps = {
  name: 'Notes',
  placeholder: 'Hint text',
  height: 68,
  maxlength: 100,
  label: 'Notes',
  disabled: false,
  testId: 'textArea',
  isRequired: false,
}
