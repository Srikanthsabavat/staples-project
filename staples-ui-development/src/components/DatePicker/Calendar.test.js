import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Calendar } from './Calendar'

describe('Calendar', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date(2022, 0, 25))
    try {
      const component = renderer.create(<Calendar {...defaultProps} />)
      expect(component.toJSON()).toMatchSnapshot()
    } finally {
      jest.useRealTimers()
    }
  })

  it('axe-core: Calendar', async () => {
    const { container } = render(<Calendar {...defaultProps} />)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: marks unavailable dates as disabled', () => {
    render(<Calendar {...defaultProps} />)

    expect(screen.getByTestId('day_0_23_122')).toHaveAttribute(
      'aria-disabled',
      'true'
    )
  })

  it('ada-functional: Triggers on keypress of Calendar', () => {
    render(<Calendar {...defaultProps} />)
    const prevBtn = screen.getByTestId('previous')
    fireEvent.click(prevBtn, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(prevBtn, { key: 'Enter', keyCode: 13 })
    expect(screen.getByTestId('monthsDropDown')).toBeInTheDocument()

    const nextBtn = screen.getByTestId('next')
    fireEvent.click(nextBtn, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(nextBtn, { key: 'Enter', keyCode: 13 })
    expect(screen.getByTestId('monthsDropDown')).toBeInTheDocument()

    const getText = screen.getByTestId('day_0_1_122')
    fireEvent.keyDown(getText, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(getText, { key: 'Escape', keyCode: 27 })
    expect(screen.getByTestId('monthsDropDown')).toBeInTheDocument()

    fireEvent.keyDown(getText, { key: 'ArrowLeft', keyCode: 37 })
    fireEvent.keyDown(getText, { key: 'ArrowUp', keyCode: 38 })
    fireEvent.keyDown(getText, { key: 'ArrowRight', keyCode: 39 })
    fireEvent.keyDown(getText, { key: 'ArrowDown', keyCode: 40 })
    expect(screen.getByTestId('monthsDropDown')).toBeInTheDocument()
  })

  it('functional: triggers callback when a calendar date is selected', () => {
    const callback = jest.fn()
    render(<Calendar
      {...defaultProps}
      onSelect={callback}
    />)
    const getText = screen.getByTestId('day_0_1_122')
    fireEvent.click(getText, { key: 'Enter', keyCode: 13 })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('functional: opens and selects from the month list by keyboard', () => {
    render(<Calendar {...defaultProps} />)
    const monthsDropDownList = screen.getByTestId('monthsDropDown')
    fireEvent.keyDown(monthsDropDownList, { key: 'Enter', keyCode: 13 })
    expect(screen.getByTestId('month-0')).toBeInTheDocument()
    const getMonthList = screen.getByTestId('month-7')
    fireEvent.keyDown(getMonthList, { key: 'Enter', keyCode: 13 })
    expect(screen.getByTestId('monthsDropDown')).toBeInTheDocument()
  })

  it('functional: opens and selects from the month list by click', () => {
    render(<Calendar {...defaultProps} />)
    const monthsDropDownList = screen.getByTestId('monthsDropDown')
    fireEvent.click(monthsDropDownList, { key: 'Enter', keyCode: 13 })
    expect(screen.getByTestId('month-0')).toBeInTheDocument()
    const getMonthList = screen.getByTestId('month-7')
    fireEvent.click(getMonthList, { key: 'Enter', keyCode: 13 })
    expect(screen.getByTestId('monthsDropDown')).toBeInTheDocument()
  })

  it('functional: opens and selects from the year list', () => {
    render(<Calendar {...defaultProps} />)
    const yearsDropDownList = screen.getByTestId('yearsDropDown')
    fireEvent.click(yearsDropDownList, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(yearsDropDownList, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(yearsDropDownList, { key: 'Escape', keyCode: 27 })
    expect(screen.getByTestId('year-0')).toBeInTheDocument()

    const getYearList = screen.getByTestId('year-0')
    fireEvent.click(getYearList, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(getYearList, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(getYearList, { key: 'Escape', keyCode: 27 })
    expect(screen.getByTestId('year-0')).toBeInTheDocument()
  })
})

// Constants
const defaultProps = {
  testId: 'calendar',
  blackoutDates: [new Date(2022, 0, 23)],
  className: 'example',
  currentInput: '',
  dateTo: new Date(2022, 0, 29),
  dateFrom: new Date(2022, 0, 25),
  dateSelected: new Date(2022, 0, 25),
  id: 'calendar_story',
  locale: 'en_US',
  size: 'lg',
  minDate: new Date(2022, 5, 29),
  maxDate: new Date(2022, 9, 29),
}
