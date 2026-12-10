import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { SingleDatePicker } from './SingleDatePicker'

const DirectIcon = () => <svg data-testid="direct-delivery-icon" />

describe('SingleDatePicker', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2026, 7, 17))
    try {
      const component = renderer.create(
        <SingleDatePicker
          defaultDate={new Date(2025, 0, 20)}
          minDate={new Date(2025, 0, 1)}
          maxDate={new Date(2025, 11, 31)}
        />
      )
      expect(component.toJSON()).toMatchSnapshot()
    } finally {
      jest.useRealTimers()
    }
  })

  it('axe-core: SingleDatePicker', async () => {
    const { container } = render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        data-testid={defaultProps.testId}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('should render without prop', () => {
    render(
      <SingleDatePicker data-testid={defaultProps.testId} />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('ada-functional: opens on focus and closes on Escape', () => {
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        data-testid={defaultProps.testId}
      />,
      global.container
    )
    const input = screen.getByTestId('singledatapicker-date-input')
    expect(input.getAttribute('aria-expanded')).toBe('false')
    fireEvent.focus(input)
    expect(input.getAttribute('aria-expanded')).toBe('true')
    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape', keyCode: 27 })
    expect(input.getAttribute('aria-expanded')).toBe('false')
  })


  it('ada-functional: calls onSelect with a valid date on Enter', () => {
    const onSelect = jest.fn()
    const minDate = new Date(2025, 0, 1)
    const maxDate = new Date(2025, 11, 31)
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        minDate={minDate}
        maxDate={maxDate}
        onSelect={onSelect}
      />,
      global.container
    )
    const input = screen.getByTestId('singledatapicker-date-input')
    fireEvent.change(input, { target: { value: '01/25/2025' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', keyCode: 13 })
    expect(onSelect).toHaveBeenCalledTimes(1)
    const selectedArg = onSelect.mock.calls[0][0]
    expect(selectedArg instanceof Date).toBe(true)
    expect(selectedArg.getFullYear()).toBe(2025)
    expect(selectedArg.getMonth()).toBe(0)
    expect(selectedArg.getDate()).toBe(25)
  })

  it('does not render a text input for delivery type', () => {
    render(
      <SingleDatePicker
        singleDatePickerType="delivery"
        defaultDate={new Date(2025, 0, 20)}
        title="Delivery date"
      />,
      global.container
    )
    expect(screen.queryByTestId('singledatapicker-date-input')).toBeNull()
  })

  it('functional: renders a direct icon component for a delivery date picker', () => {
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        icon={DirectIcon}
        maxDate={new Date(2025, 11, 31)}
        minDate={new Date(2025, 0, 1)}
        singleDatePickerType="delivery"
      />
    )

    expect(screen.getByTestId('direct-delivery-icon')).toBeInTheDocument()
  })

  it('functional: wires a custom trigger through open, change, blur, and key handlers', () => {
    const onSelect = jest.fn()
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        minDate={new Date(2025, 0, 1)}
        maxDate={new Date(2025, 11, 31)}
        onSelect={onSelect}
        renderTrigger={(triggerProps) => (
          <input
            aria-label="custom date trigger"
            {...triggerProps}
          />
        )}
      />,
      global.container
    )
    const input = screen.getByLabelText('custom date trigger')

    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: '01/25/2025' } })
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 })
    expect(onSelect).toHaveBeenCalledTimes(1)

    fireEvent.change(input, { target: { value: '01/26/2025' } })
    fireEvent.blur(input)
    expect(input.value).toBe('01/26/2025')

    fireEvent.change(input, { target: { value: '01/01/2027' } })
    fireEvent.blur(input)
    expect(input.value).toBe('01/01/2027')
  })

  it('functional: formats slash input and preserves navigation keys', () => {
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        minDate={new Date(2025, 0, 1)}
        maxDate={new Date(2025, 11, 31)}
      />,
      global.container
    )
    const input = screen.getByTestId('singledatapicker-date-input')

    fireEvent.change(input, { target: { value: '1' } })
    fireEvent.keyDown(input, { key: '/', keyCode: 191 })
    expect(input.value).toBe('01/')

    fireEvent.change(input, { target: { value: '01/2' } })
    fireEvent.keyDown(input, { key: '/', keyCode: 191 })
    expect(input.value).toBe('01/02/')

    fireEvent.keyDown(input, { key: 'ArrowRight', keyCode: 39 })
    fireEvent.keyDown(input, { key: 'ArrowLeft', keyCode: 37 })
    expect(input.value).toBe('01/02/')
  })
  it('functional: wires a custom trigger through open, change, blur, and key handlers', () => {
    const onSelect = jest.fn()
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        minDate={new Date(2025, 0, 1)}
        maxDate={new Date(2025, 11, 31)}
        onSelect={onSelect}
        renderTrigger={(triggerProps) => (
          <input
            aria-label="custom date trigger"
            {...triggerProps}
          />
        )}
      />,
      global.container
    )
    const input = screen.getByLabelText('custom date trigger')

    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: '01/25/2025' } })
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 })
    expect(onSelect).toHaveBeenCalledTimes(1)

    fireEvent.change(input, { target: { value: '01/26/2025' } })
    fireEvent.blur(input)
    expect(input.value).toBe('01/26/2025')

    fireEvent.change(input, { target: { value: '01/01/2027' } })
    fireEvent.blur(input)
    expect(input.value).toBe('01/01/2027')
  })

  it('functional: formats slash input and preserves navigation keys', () => {
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        minDate={new Date(2025, 0, 1)}
        maxDate={new Date(2025, 11, 31)}
      />,
      global.container
    )
    const input = screen.getByTestId('singledatapicker-date-input')

    fireEvent.change(input, { target: { value: '1' } })
    fireEvent.keyDown(input, { key: '/', keyCode: 191 })
    expect(input.value).toBe('01/')

    fireEvent.change(input, { target: { value: '01/2' } })
    fireEvent.keyDown(input, { key: '/', keyCode: 191 })
    expect(input.value).toBe('01/02/')

    fireEvent.keyDown(input, { key: 'ArrowRight', keyCode: 39 })
    fireEvent.keyDown(input, { key: 'ArrowLeft', keyCode: 37 })
    expect(input.value).toBe('01/02/')
  })
  it('functional: wires a custom trigger through open, change, blur, and key handlers', () => {
    const onSelect = jest.fn()
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        minDate={new Date(2025, 0, 1)}
        maxDate={new Date(2025, 11, 31)}
        onSelect={onSelect}
        renderTrigger={(triggerProps) => (
          <input
            aria-label="custom date trigger"
            {...triggerProps}
          />
        )}
      />,
      global.container
    )
    const input = screen.getByLabelText('custom date trigger')

    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: '01/25/2025' } })
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 })
    expect(onSelect).toHaveBeenCalledTimes(1)

    fireEvent.change(input, { target: { value: '01/26/2025' } })
    fireEvent.blur(input)
    expect(input.value).toBe('01/26/2025')

    fireEvent.change(input, { target: { value: '01/01/2027' } })
    fireEvent.blur(input)
    expect(input.value).toBe('01/01/2027')
  })

  it('functional: formats slash input and preserves navigation keys', () => {
    render(
      <SingleDatePicker
        defaultDate={new Date(2025, 0, 20)}
        minDate={new Date(2025, 0, 1)}
        maxDate={new Date(2025, 11, 31)}
      />,
      global.container
    )
    const input = screen.getByTestId('singledatapicker-date-input')

    fireEvent.change(input, { target: { value: '1' } })
    fireEvent.keyDown(input, { key: '/', keyCode: 191 })
    expect(input.value).toBe('01/')

    fireEvent.change(input, { target: { value: '01/2' } })
    fireEvent.keyDown(input, { key: '/', keyCode: 191 })
    expect(input.value).toBe('01/02/')

    fireEvent.keyDown(input, { key: 'ArrowRight', keyCode: 39 })
    fireEvent.keyDown(input, { key: 'ArrowLeft', keyCode: 37 })
    expect(input.value).toBe('01/02/')
  })
})

//it restores current date on invalid input and Enter key press
it('ada-functional: restores current date on invalid input and Enter key press', () => {
  const onSelect = jest.fn()
  const minDate = new Date('March 5, 2025')
  const maxDate = new Date('March 20, 2025')
  render(
    <SingleDatePicker
      defaultDate={new Date('March 17, 2025')}
      minDate={minDate}
      maxDate={maxDate}
      onSelect={onSelect}
      data-testid={defaultProps.testId}
    />,
    global.container
  )
  const input = screen.getByTestId('singledatapicker-date-input')
  fireEvent.change(input, { target: { value: '01/25/2025' } })
  fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', keyCode: 13 })
  expect(input.value).toBe('03/17/2025')
  expect(onSelect).not.toHaveBeenCalled()
})

// Constants
const defaultProps = {
  testId: 'SingleDatePicker',
}
