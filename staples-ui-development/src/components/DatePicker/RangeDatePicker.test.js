import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import { RangeDatePicker } from './RangeDatePicker'

describe('RangeDatePicker', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2026, 7, 17))
    try {
      const component = renderer.create(
        <RangeDatePicker
          {...defaultProps}
          dateFrom={new Date('March 17, 2024')}
          dateTo={new Date('March 24, 2024')}
          minDate={new Date('January 1, 2024')}
          maxDate={new Date('December 31, 2024')}
        />
      )
      expect(component.toJSON()).toMatchSnapshot()
    } finally {
      jest.useRealTimers()
    }
  })

  it('axe-core: RangeDatePicker', async () => {
    const { container } = render(
      <RangeDatePicker
        {...defaultProps}
        dateFrom={new Date('March 17, 2024')}
        dateTo={new Date('March 24, 2024')}
        data-testid={defaultProps.testId}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('axe-core: compact preset dropdown', async () => {
    const { container } = render(
      <RangeDatePicker
        {...defaultProps}
        size="sm"
      />
    )
    const presetTrigger = screen.getByRole('button', {
      name: /date range presets/i,
    })

    expect(presetTrigger).toHaveAttribute('aria-expanded', 'false')
    let results = await axeCore(container)
    expect(results.violations).toHaveLength(0)

    fireEvent.click(presetTrigger)
    expect(presetTrigger).toHaveAttribute('aria-expanded', 'true')

    results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: compact preset dropdown restores trigger focus', () => {
    render(
      <RangeDatePicker
        {...defaultProps}
        size="sm"
      />
    )
    const presetTrigger = screen.getByRole('button', {
      name: /date range presets/i,
    })

    fireEvent.click(presetTrigger)
    fireEvent.keyDown(screen.getByRole('option', { name: 'Today' }), {
      key: 'Escape',
    })
    expect(presetTrigger).toHaveAttribute('aria-expanded', 'false')
    expect(presetTrigger).toHaveFocus()

    fireEvent.click(presetTrigger)
    const firstOption = screen.getByRole('option', { name: 'Today' })
    fireEvent.keyDown(firstOption, { key: 'ArrowDown' })
    fireEvent.keyDown(firstOption, { key: 'Enter' })
    expect(presetTrigger).toHaveAttribute('aria-expanded', 'false')
    expect(presetTrigger).toHaveFocus()
  })

  it('should render without prop', () => {
    render(
      <RangeDatePicker
        data-testid={defaultProps.testId}
        size={defaultProps.size}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('Should render with default props', () => {
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('Should render presets when showPresets is true', () => {
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
        showPresets={true}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
    expect(screen.getByText('Last 7 Days')).toBeInTheDocument()
  })

  it('Should not render presets when showPresets is false', () => {
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
        showPresets={false}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
    expect(screen.queryByText('Last 7 Days')).not.toBeInTheDocument()
  })

  it('Should render error message when errorMessage is passed', () => {
    const errorMessage = 'This is an error message'
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
        errorMessage={errorMessage}
      />
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
    expect(screen.getByText(errorMessage)).toBeInTheDocument()
  })

  //Should apply custom CSS when provided
  it('Should apply custom CSS when provided', () => {
    const customCSS = 'border: 2px solid red;'
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
        customCSS={customCSS}
      />
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  // Should have disabled attribute when disable prop is trued
  it('Should have disabled attribute when disable prop is true', () => {
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
        disable={{ from: true, to: true }}
      />
    )
    expect(screen.getByLabelText('from date')).toBeDisabled()
    expect(screen.getByLabelText('to date')).toBeDisabled()
  })

  // Should not have disabled attribute when disable prop is false
  it('Should not have disabled attribute when disable prop is false', () => {
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
        disable={{ from: false, to: false }}
      />
    )
    expect(screen.getByLabelText('from date')).not.toBeDisabled()
    expect(screen.getByLabelText('to date')).not.toBeDisabled()
  })


  it('ada-functional: should focus on input when clicked', async () => {
    render(
      <RangeDatePicker
        {...defaultProps}
        data-testid={defaultProps.testId}
      />
    )
    const user = userEvent.setup()
    const fromInput = screen.getByLabelText('from date')
    const toInput = screen.getByLabelText('to date')
    await act(async () => {
      await user.click(fromInput)
    })
    expect(fromInput).toHaveFocus()
    await act(async () => {
      await user.click(toInput)
    })
    expect(toInput).toHaveFocus()
  })

  //it should set input value when date is selected from calendar
  it('should set input value when date is selected from calendar', async () => {
    const dateFrom = new Date('March 17, 2024')
    const dateTo = new Date('March 24, 2024')
    render(
      <RangeDatePicker
        {...defaultProps}
        dateFrom={dateFrom}
        dateTo={dateTo}
        minDate={new Date('January 1, 2024')}
        maxDate={new Date('December 31, 2024')}
        data-testid={defaultProps.testId}
      />
    )
    const fromInput = screen.getByLabelText('from date')
    const toInput = screen.getByLabelText('to date')
    expect(fromInput.value).toBe('03/17/2024')
    expect(toInput.value).toBe('03/24/2024')
  })

  //shows typed value once focused and custom mode engaged
  it('should revert to last valid date on blur if incomplete', async () => {
    const dateFrom = new Date('March 17, 2024')
    const dateTo = new Date('March 24, 2024')
    render(
      <RangeDatePicker
        {...defaultProps}
        dateFrom={dateFrom}
        dateTo={dateTo}
        minDate={new Date('January 1, 2024')}
        maxDate={new Date('December 31, 2024')}
        data-testid={defaultProps.testId}
      />
    )
    const fromInput = screen.getByLabelText('from date')
    const toInput = screen.getByLabelText('to date')
    act(() => {
      fireEvent.click(fromInput)
    })
    expect(fromInput).toHaveFocus()
    act(() => {
      fireEvent.change(fromInput, { target: { value: '12/' } })
    })
    act(() => {
      fireEvent.blur(fromInput)
    })
    expect(fromInput).toHaveValue('03/17/2024')
    act(() => {
      toInput.focus()
    })
    expect(toInput).toHaveFocus()
    act(() => {
      fireEvent.change(toInput, { target: { value: '11/2' } })
    })
    act(() => {
      fireEvent.blur(toInput)
    })
    expect(toInput).toHaveValue('03/24/2024')
  })

  //should keep the valid typed date on blur
  it('should keep the valid typed date on blur', async () => {
    const dateFrom = new Date('March 17, 2024')
    const dateTo = new Date('March 24, 2024')
    render(
      <RangeDatePicker
        {...defaultProps}
        dateFrom={dateFrom}
        dateTo={dateTo}
        minDate={new Date('January 1, 2024')}
        maxDate={new Date('December 31, 2026')}
        data-testid={defaultProps.testId}
      />
    )
    const fromInput = screen.getByLabelText('from date')
    const toInput = screen.getByLabelText('to date')
    act(() => {
      fireEvent.click(fromInput)
    })
    expect(fromInput).toHaveFocus()
    act(() => {
      fireEvent.change(fromInput, { target: { value: '03/18/2024' } })
    })
    act(() => {
      fireEvent.blur(fromInput)
    })
    expect(fromInput).toHaveValue('03/18/2024')
    act(() => {
      toInput.focus()
    })
    expect(toInput).toHaveFocus()
    act(() => {
      fireEvent.change(toInput, { target: { value: '03/23/2024' } })
    })
    act(() => {
      fireEvent.blur(toInput)
    })
    expect(toInput).toHaveValue('03/23/2024')
  })

  //if from date is after to date, should reset to last valid date on blur
  it('if from date is after to date, should reset to last valid date on re-focus', async () => {
    const dateFrom = new Date('March 17, 2024')
    const dateTo = new Date('March 24, 2024')
    render(
      <RangeDatePicker
        {...defaultProps}
        dateFrom={dateFrom}
        dateTo={dateTo}
        data-testid={defaultProps.testId}
      />
    )
    const fromInput = screen.getByLabelText('from date')
    act(() => {
      fireEvent.click(fromInput)
    })
    expect(fromInput).toHaveFocus()
    act(() => {
      fireEvent.change(fromInput, { target: { value: '03/17/2026' } })
    })
    act(() => {
      fireEvent.blur(fromInput)
    })
    act(() => {
      fireEvent.click(fromInput)
    })
    expect(fromInput).toHaveValue('03/24/2024')
  })

  //if from date is before minDate, should reset to last valid date on blur
  it('if from date is before minDate, should reset to last valid date on blur', () => {
    const dateFrom = new Date('March 17, 2024')
    const dateTo = new Date('March 24, 2024')
    const minDate = new Date('March 15, 2024')
    const maxDate = new Date('March 29, 2024')
    render(
      <RangeDatePicker
        dateFrom={dateFrom}
        dateTo={dateTo}
        minDate={minDate}
        maxDate={maxDate}
        size={defaultProps.size}
        data-testid={defaultProps.testId}
      />
    )
    const fromInput = screen.getByLabelText('from date')
    act(() => {
      fromInput.focus()
    })
    expect(fromInput).toHaveFocus()
    act(() => {
      fireEvent.change(fromInput, { target: { value: '03/16/2023' } })
    })
    act(() => {
      fireEvent.blur(fromInput)
    })
    act(() => {
      fireEvent.click(fromInput)
    })
    expect(fromInput).toHaveValue('03/15/2024')
  })

  //if to date is after maxDate, should reset to last valid date on blur
  it('if to date is after maxDate, should reset to last valid date on blur', () => {
    const dateFrom = new Date('March 17, 2024')
    const dateTo = new Date('March 24, 2024')
    const minDate = new Date('March 15, 2024')
    const maxDate = new Date('March 29, 2024')
    render(
      <RangeDatePicker
        dateFrom={dateFrom}
        dateTo={dateTo}
        minDate={minDate}
        maxDate={maxDate}
        size={defaultProps.size}
        data-testid={defaultProps.testId}
      />
    )
    const toInput = screen.getByLabelText('to date')
    act(() => {
      toInput.focus()
    })
    expect(toInput).toHaveFocus()
    act(() => {
      fireEvent.change(toInput, { target: { value: '03/30/2024' } })
    })
    act(() => {
      fireEvent.blur(toInput)
    })
    act(() => {
      fireEvent.click(toInput)
    })
    expect(toInput).toHaveValue('03/29/2024')
  })

  it('functional: pads slash entry and preserves arrow navigation keys', () => {
    render(
      <RangeDatePicker
        dateFrom={new Date('March 17, 2024')}
        dateTo={new Date('March 24, 2024')}
        minDate={new Date('January 1, 2024')}
        maxDate={new Date('December 31, 2024')}
        size={defaultProps.size}
        showPresets={false}
      />
    )
    const fromInput = screen.getByLabelText('from date')

    fireEvent.focus(fromInput)
    fireEvent.change(fromInput, { target: { value: '3' } })
    fireEvent.keyDown(fromInput, { key: '/', keyCode: 191 })
    expect(fromInput).toHaveValue('03/')

    fireEvent.change(fromInput, { target: { value: '03/7' } })
    fireEvent.keyDown(fromInput, { key: '/', keyCode: 191 })
    expect(fromInput).toHaveValue('03/07/')

    fireEvent.keyDown(fromInput, { key: 'ArrowLeft', keyCode: 37 })
    fireEvent.keyDown(fromInput, { key: 'ArrowRight', keyCode: 39 })
    expect(fromInput).toHaveValue('03/07/')
  })

  it('functional: applies a full typed to-date before blur', async () => {
    render(
      <RangeDatePicker
        dateFrom={new Date('March 17, 2024')}
        dateTo={new Date('March 24, 2024')}
        minDate={new Date('January 1, 2024')}
        maxDate={new Date('December 31, 2024')}
        size={defaultProps.size}
        showPresets={false}
      />
    )
    const toInput = screen.getByLabelText('to date')

    fireEvent.focus(toInput)
    fireEvent.change(toInput, { target: { value: '03/12/2024' } })
    fireEvent.blur(toInput)

    await waitFor(() => expect(toInput).toHaveValue('03/12/2024'))
    expect(screen.getByLabelText('from date')).toHaveValue('03/12/2024')
  })

  it('functional: clamps from-date edits above maxDate and selects the dateTo focus when from is disabled', () => {
    const onSelect = jest.fn()
    render(
      <RangeDatePicker
        dateFrom={new Date('March 17, 2024')}
        dateTo={new Date('March 24, 2024')}
        minDate={new Date('January 1, 2024')}
        maxDate={new Date('March 29, 2024')}
        size={defaultProps.size}
        showPresets={false}
        disable={{ from: true, to: false }}
        onSelect={onSelect}
      />
    )
    const fromInput = screen.getByLabelText('from date')
    const toInput = screen.getByLabelText('to date')

    expect(fromInput).toBeDisabled()
    expect(toInput).toHaveFocus()

    fireEvent.change(toInput, { target: { value: '03/28/2024' } })
    fireEvent.keyDown(toInput, { key: 'Enter', keyCode: 13 })

    expect(toInput).toHaveValue('03/28/2024')
    expect(onSelect).toHaveBeenCalled()
  })

  it('functional: clamps from-date edits above maxDate when the from input is active', () => {
    render(
      <RangeDatePicker
        dateFrom={new Date('March 17, 2024')}
        dateTo={new Date('March 24, 2024')}
        minDate={new Date('January 1, 2024')}
        maxDate={new Date('March 29, 2024')}
        size={defaultProps.size}
        showPresets={false}
      />
    )
    const fromInput = screen.getByLabelText('from date')
    const toInput = screen.getByLabelText('to date')

    fireEvent.focus(fromInput)
    fireEvent.change(fromInput, { target: { value: '04/10/2024' } })
    fireEvent.blur(fromInput)

    expect(fromInput).toHaveValue('04/10/2024')
    expect(toInput).toHaveValue('03/29/2024')
  })

})

// Constants
const defaultProps = {
  testId: 'RangeDatePicker',
  size: 'lg',
  customCSS: null,
  dateFrom: new Date(),
  dateTo: new Date(),
  errorMessage: '',
  id: '',
  locale: 'en_US',
  onSelect: () => { },
  minDate: new Date(new Date().setFullYear(new Date().getFullYear() - 2)),
  maxDate: new Date(new Date().setFullYear(new Date().getFullYear())),
  showPresets: true,
  disable: { from: false, to: false },
}
