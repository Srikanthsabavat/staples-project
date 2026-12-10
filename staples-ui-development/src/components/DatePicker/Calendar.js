import PropTypes from 'prop-types'
import React, { useState, useEffect, useRef, useMemo } from 'react'
import CaretDownIcon from '../../icons/caret-down'
import CaretLeftIcon from '../../icons/caret-left'
import CaretRightIcon from '../../icons/caret-right'
import CaretUpIcon from '../../icons/caret-up'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import {
  CalendarSquare,
  CalendarContainer,
  CalendarHeader,
  CalendarArrows,
  CalendarSelector,
  MMYYContainer,
  OptionsList,
  WeekContainer,
  MonthCarousel,
  DaysContainer,
} from './Calendar.styles'
import {
  getDateFromDay,
  getDays,
  getWeek,
  getYears,
  CALENDAR_CONSTANTS,
} from './DateUtilities'
import { Locale } from './Locale'

export const Calendar = ({
  blackoutDates = [],
  currentInput = '',
  dateFrom = null,
  dateSelected = null,
  dateTo = null,
  locale = 'en_US',
  onSelect = () => {},
  size = 'lg',
  minDate = new Date(new Date().setFullYear(new Date().getFullYear() - 2)),
  maxDate = new Date(new Date().setFullYear(new Date().getFullYear() + 2)),
  datePickerTypes = '',
  keyDown = () => {},
  ...rest
}) => {
  const today = new Date().setHours(0, 0, 0, 0)
  // null checks and number conversions
  const numericDateFrom = dateFrom ? dateFrom.setHours(0, 0, 0, 0) : null
  const numericDateTo = dateTo ? dateTo.setHours(0, 0, 0, 0) : null
  const numericDateSelected = dateSelected
    ? dateSelected.setHours(0, 0, 0, 0)
    : null
  const numericBlackoutDates = blackoutDates.map((e) => e.setHours(0, 0, 0, 0))
  const calendarRef = useRef(null)
  const dropdownRef = useRef(null)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())

  useEffect(() => {
    const tempCurrentDate = currentInput === 'dateFrom' ? dateFrom : dateTo
    setCurrentDate(tempCurrentDate)
  }, [currentInput, dateFrom, dateTo])

  useEffect(() => {
    setSelectedYear(
      currentDate ? currentDate.getFullYear() : dateSelected.getFullYear()
    )
    setSelectedMonth(
      currentDate ? currentDate.getMonth() : dateSelected.getMonth()
    ) // getMonth() is 0 indexed (Jan = 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentDate])

  const [showSelectMonth, setShowSelectMonth] = useState(false)
  const [showSelectYear, setShowSelectYear] = useState(false)
  const [showMonth, setShowMonth] = useState('')
  const [isMinDate, setIsMinDate] = useState(false)
  const [isMaxDate, setIsMaxDate] = useState(false)

  // constants
  const MMYYDropdownStatus = showSelectMonth || showSelectYear
  const { months } = Locale[locale]
  const yearsList = getYears(minDate, maxDate)

  useMemo(() => {
    setIsMinDate(
      minDate != '' &&
        minDate.getMonth() === selectedMonth &&
        minDate.getFullYear() === selectedYear
    )
    setIsMaxDate(
      maxDate != '' &&
        maxDate.getMonth() === selectedMonth &&
        maxDate.getFullYear() === selectedYear
    )
  }, [selectedMonth, selectedYear, minDate, maxDate])

  // Helper functions with JSX generation

  // generates the days in the calendar based on month/year
  const generateDayList = (dateList, monthOffset) =>
    dateList.map((elem, index) => {
      const currentCalendarDay = getDateFromDay(
        elem,
        monthOffset,
        selectedMonth,
        selectedYear
      )
      const disableDates =
        (selectedYear === minDate.getFullYear() &&
          selectedMonth === minDate.getMonth() &&
          elem < minDate.getDate()) ||
        (selectedYear === maxDate.getFullYear() &&
          selectedMonth === maxDate.getMonth() &&
          elem > maxDate.getDate())

      const isSingleSelected =
        numericDateFrom === numericDateTo
          ? numericDateFrom === currentCalendarDay
          : false
      const isBlackoutDay = numericBlackoutDates.includes(currentCalendarDay)
      const isBlank = true
      const isSelectedRange =
        currentCalendarDay > numericDateFrom &&
        currentCalendarDay < numericDateTo
      const isSelected =
        numericDateSelected === currentCalendarDay ||
        (!isSelectedRange && isSingleSelected)
      const currentMonth = new Date(currentCalendarDay).getMonth()
      const currentYear = new Date(currentCalendarDay).getYear()
      const isDateFrom =
        numericDateFrom === currentCalendarDay &&
        numericDateTo !== currentCalendarDay
      const isDateTo =
        numericDateTo === currentCalendarDay &&
        numericDateFrom !== currentCalendarDay

      return elem === '' ? (
        <CalendarSquare
          aria-hidden
          key={`${index}_blank`}
          isBlank={isBlank}
          tabIndex="-1"
          size={size}
          datePickerType={datePickerTypes}
        />
      ) : (
        // add keydown event
        <CalendarSquare
          role="button"
          aria-label={`${elem} ${
            isSelectedRange || isDateFrom || isDateTo ? 'Selected' : ''
          }`}
          aria-disabled={
            isBlackoutDay || disableDates ? true : undefined
          }
          tabIndex={
            monthOffset === 0
              ? isBlackoutDay
                ? '-1'
                : disableDates
                ? '-1'
                : '0'
              : '-1'
          }
          id={`day_${currentMonth}_${elem}_${currentYear}`}
          key={elem}
          data-testid={`day_${currentMonth}_${elem}_${currentYear}`}
          size={size}
          isBlackoutDay={isBlackoutDay || disableDates}
          isToday={currentCalendarDay === today}
          isSelected={isSelected}
          isDateFrom={isDateFrom}
          isDateTo={isDateTo}
          isSelectedRange={isSelectedRange}
          onKeyDown={
            isBlackoutDay || disableDates
              ? null
              : (e) => dayKeyDown(e, currentCalendarDay, currentInput)
          }
          onClick={
            isBlackoutDay || disableDates
              ? null
              : () => onSelect(currentCalendarDay, currentInput)
          }
          datePickerType={datePickerTypes}
        >
          {elem}
        </CalendarSquare>
      )
    })

  // generates list of months for month dropdown
  const MappedMonthsList = months.map((elem, index) => {
    const disableMonths =
      (selectedYear === minDate.getFullYear() && index < minDate.getMonth()) ||
      (selectedYear === maxDate.getFullYear() && index > maxDate.getMonth())
    return (
      <OptionsList
        data-testid={`month-${index}`}
        id={`month-${index}`}
        tabIndex={disableMonths ? '-1' : '0'}
        selected={selectedMonth === index}
        disabled={disableMonths}
        onKeyDown={(e) => !disableMonths && monthYearKeyDown(e, 'month', index)}
        onClick={() => !disableMonths && handleMonthYearSelect('month', index)}
        key={index}
        size={size}
        aria-label={`${elem}  ${index === selectedMonth ? 'Selected' : ''}`}
      >
        {elem}
      </OptionsList>
    )
  })

  // generates list of years for year dropdown
  const MappedYearsList = yearsList.map((elem, index) => (
    <OptionsList
      id={`year-${index}`}
      data-testid={`year-${index}`}
      type="button"
      tabIndex="0"
      key={elem}
      aria-label={`${elem}  ${elem === selectedYear ? 'Selected' : ''}`}
      selected={selectedYear === elem}
      onKeyDown={(e) => monthYearKeyDown(e, 'year', elem)}
      onClick={() => handleMonthYearSelect('year', elem)}
      size={size}
    >
      {elem}
    </OptionsList>
  ))

  // Keydowns

  // keydown handler for the year and month buttons
  const monthYearKeyDown = (e, type, index) => {
    switch (getEventKey(e)) {
      case CANON_TO_EVENT_KEY.enter:
        if (type === 'month') {
          handleMonthYearSelect('month', index)
        } else {
          handleMonthYearSelect('year', index)
          e.preventDefault()
        }
        break
      case CANON_TO_EVENT_KEY.esc:
        setShowSelectMonth(false)
        setShowSelectYear(false)
        focusDay(1, new Date(selectedYear, selectedMonth, 1))
        break
      default:
        break
    }
  }

  // keydown handler for the year and month dropdowns
  const monthYearDropdownBtnKeyDown = (e, type) => {
    switch (getEventKey(e)) {
      case CANON_TO_EVENT_KEY.enter:
        handleMonthYearDropdown(e, type)
        dropdownRef.current.focus()
        e.preventDefault()
        break
      case CANON_TO_EVENT_KEY.esc:
        setShowSelectMonth(false)
        setShowSelectYear(false)
        break
      default:
        break
    }
  }

  // calendar day focus helper function
  const focusDay = (dayValue, dayDate) => {
    const calendarDayId = document.getElementById(
      `day_${dayDate.getMonth()}_${dayValue}_${dayDate.getYear()}`
    )
    if (dayValue > 1 && calendarDayId !== null) {
      calendarDayId.focus()
    } else {
      document
        .getElementById(`day_${dayDate.getMonth()}_1_${dayDate.getYear()}`)
        .focus()
    }
  }

  // keydown handler for calendar day
  const dayKeyDown = (e, day, input) => {
    const dayDate = new Date(day)
    switch (getEventKey(e)) {
      case CANON_TO_EVENT_KEY.enter:
        onSelect(day, input)
        e.preventDefault()
        break
      case CANON_TO_EVENT_KEY.esc:
        keyDown(e)
        break
      case CANON_TO_EVENT_KEY.up:
        focusDay(dayDate.getDate() - 7, dayDate)
        e.preventDefault()
        break
      case CANON_TO_EVENT_KEY.down:
        focusDay(dayDate.getDate() + 7, dayDate)
        e.preventDefault()
        break
      case CANON_TO_EVENT_KEY.left:
        focusDay(dayDate.getDate() - 1, dayDate)
        e.preventDefault()
        break
      case CANON_TO_EVENT_KEY.right:
        focusDay(dayDate.getDate() + 1, dayDate)
        e.preventDefault()
        break
      default:
        break
    }
  }

  // Helper Functions

  // generates next month transition
  const getNextMonth = (newMonth, monthToShow) => {
    setShowMonth(monthToShow)
    setTimeout(
      () => {
        if (newMonth < CALENDAR_CONSTANTS.JANUARY_OFFSET) {
          // jan -> dec
          setSelectedMonth(CALENDAR_CONSTANTS.DECEMBER_OFFSET)
          setSelectedYear(selectedYear - 1)
        } else if (newMonth > CALENDAR_CONSTANTS.DECEMBER_OFFSET) {
          // dec -> jan
          setSelectedMonth(CALENDAR_CONSTANTS.JANUARY_OFFSET)
          setSelectedYear(selectedYear + 1)
        } else {
          setSelectedMonth(newMonth)
        }
        setShowSelectMonth(false)
        setShowSelectYear(false)
        setShowMonth('')
      },
      CALENDAR_CONSTANTS.ANIMATION_TIMING,
      newMonth
    )
  }

  // helper function that handles month and year selection
  const handleMonthYearSelect = (type, selection) => {
    if (type === 'month') {
      setSelectedMonth(selection)
      setShowSelectMonth(false)
    } else {
      if (selection == minDate.getFullYear()) {
        setSelectedMonth(minDate.getMonth())
      } else if (selection == maxDate.getFullYear()) {
        setSelectedMonth(maxDate.getMonth())
      } else {
        setSelectedMonth(0)
      }
      setSelectedYear(selection)
      setShowSelectYear(false)
    }
  }

  // helper function to show month or year dropdown
  const handleMonthYearDropdown = (e, type) => {
    setShowSelectMonth(type === 'month' ? !showSelectMonth : false)
    setShowSelectYear(type === 'year' ? !showSelectYear : false)
    e.persist()
  }

  // helper function to handle outside click
  function handleOutsideClick(event) {
    if (calendarRef.current && !calendarRef.current.contains(event.target)) {
      setShowSelectMonth(false)
      setShowSelectYear(false)
    }
  }

  // helper function to get prev month
  const handleGetPrevMonth = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      getNextMonth(selectedMonth - 1, 'prev')
    }
  }

  // helper function to get next month
  const handleGetNextMonth = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      getNextMonth(selectedMonth + 1, 'prev')
    }
  }

  // helper functions to get lists of days for prev, current, and next months
  const prevMonth = generateDayList(
    getDays(selectedYear, selectedMonth - 1),
    -1
  )
  const currentMonth = generateDayList(getDays(selectedYear, selectedMonth), 0)
  const nextMonth = generateDayList(
    getDays(selectedYear, selectedMonth + 1),
    +1
  )

  // useEffects

  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick, false)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick, false)
    }
  }, [])

  useEffect(() => {
    if (MMYYDropdownStatus) {
      dropdownRef.current.focus()
    }
  }, [MMYYDropdownStatus, dropdownRef])

  useEffect(() => {
    if (dateSelected) {
      setSelectedYear(dateSelected.getFullYear())
      setSelectedMonth(dateSelected.getMonth())
    }
  }, [dateSelected])

  return (
    <CalendarContainer
      ref={calendarRef}
      size={size}
      datePickerType={datePickerTypes}
      {...rest}
      data-sui
    >
      <CalendarHeader>
        <CalendarArrows
          type="left"
          role="button"
          tabIndex="0"
          hide={isMinDate}
          onKeyDown={handleGetPrevMonth}
          onClick={() => getNextMonth(selectedMonth - 1, 'prev')}
          data-testid="previous"
          aria-label="Previous month"
        >
          <CaretLeftIcon
            color="dark_gray"
            size={16}
          />
        </CalendarArrows>
        <div>
          <CalendarSelector
            tabIndex="0"
            selected={showSelectMonth}
            onKeyDown={(e) => monthYearDropdownBtnKeyDown(e, 'month')}
            onClick={(e) => {
              handleMonthYearDropdown(e, 'month')
            }}
            data-testid="monthsDropDown"
          >
            <span>{months[selectedMonth]}</span>
            {showSelectMonth ? <CaretUpIcon
              color="dark_gray"
              size={16}
            /> : <CaretDownIcon
              color="dark_gray"
              size={16}
            />}
          </CalendarSelector>
          <CalendarSelector
            tabIndex="0"
            selected={showSelectMonth}
            onKeyDown={(e) => monthYearDropdownBtnKeyDown(e, 'year')}
            onClick={(e) => {
              handleMonthYearDropdown(e, 'year')
            }}
            data-testid="yearsDropDown"
          >
            <span>{selectedYear}</span>
            {showSelectYear ? <CaretUpIcon
              color="dark_gray"
              size={16}
            /> : <CaretDownIcon
              color="dark_gray"
              size={16}
            />}
          </CalendarSelector>
        </div>
        <CalendarArrows
          type="right"
          role="button"
          tabIndex="0"
          hide={isMaxDate}
          onKeyDown={handleGetNextMonth}
          onClick={() => getNextMonth(selectedMonth + 1, 'next')}
          data-testid="next"
          aria-label="Next month"
        >
          <CaretRightIcon
            color="dark_gray"
            size={16}
          />
        </CalendarArrows>
      </CalendarHeader>
      <div>
        <MMYYContainer
          ref={dropdownRef}
          tabIndex="0"
          MMYYDropdownStatus={MMYYDropdownStatus}
          size={size}
          onKeyDown={(e) =>
            getEventKey(e) === CANON_TO_EVENT_KEY.esc &&
            focusDay(1, new Date(selectedYear, selectedMonth, 1))
          }
          id="month-year-dropdown"
        >
          {showSelectMonth ? MappedMonthsList : MappedYearsList}
        </MMYYContainer>
        <WeekContainer>{getWeek(Locale[locale].weekAbbr)}</WeekContainer>
        <div>
          <MonthCarousel showMonth={showMonth}>
            <DaysContainer>{prevMonth}</DaysContainer>
            <DaysContainer>{currentMonth}</DaysContainer>
            <DaysContainer>{nextMonth}</DaysContainer>
          </MonthCarousel>
        </div>
      </div>
    </CalendarContainer>
  )
}

/** Props **/

Calendar.propTypes = {
  blackoutDates: PropTypes.arrayOf(Date),
  className: PropTypes.string,
  currentInput: PropTypes.string,
  dateTo: PropTypes.instanceOf(Date),
  dateFrom: PropTypes.instanceOf(Date),
  dateSelected: PropTypes.instanceOf(Date),
  id: PropTypes.string,
  locale: PropTypes.oneOf(['en_US']),
  onSelect: PropTypes.func,
  size: PropTypes.oneOf(['lg', 'sm', 'xs']),
  minDate: PropTypes.instanceOf(Date),
  maxDate: PropTypes.instanceOf(Date),
  datePickerTypes: PropTypes.string,
  keyDown: PropTypes.func,
}
