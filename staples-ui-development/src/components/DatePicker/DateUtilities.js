import React from 'react'

export const getDateFromDay = (day, monthOffset, month, year) =>
  new Date(year, month + monthOffset, day).setHours(0, 0, 0, 0)

export const getDays = (selectedYear, selectedMonth) => {
  const firstDayOfMonth = new Date(selectedYear, selectedMonth, 1).getDay()
  // add selectedMonth + 1 to account for how the last day is calculated using Date()
  const numDays = new Date(selectedYear, selectedMonth + 1, 0).getDate()
  const lastDayOfMonth = new Date(selectedYear, selectedMonth + 1, 0).getDay()
  // number of days left in week after last of the month (there will only ever be 6 days to work with since at least one date is occupied)
  const lastDayOffset = CALENDAR_CONSTANTS.WEEKDAYS_OFFSET - lastDayOfMonth
  // determines whether an extra row is needed for calendar
  const additionalRow =
    firstDayOfMonth + numDays + lastDayOffset >
      CALENDAR_CONSTANTS.MAX_DAYS_IN_MONTH
      ? CALENDAR_CONSTANTS.NO_EXTRA_WEEK
      : CALENDAR_CONSTANTS.EXTRA_WEEK

  const allDays = []
  // the range is the total number of days in all the weeks in the month (i.e., if dates spread over 5 weeks, there's 35 possible days in that calendar view)
  for (
    let i = 1;
    i <= firstDayOfMonth + numDays + lastDayOffset + additionalRow;
    i++
  ) {
    if (i <= firstDayOfMonth || i > firstDayOfMonth + numDays) {
      allDays.push('')
    } else {
      allDays.push(i - firstDayOfMonth)
    }
  }
  return allDays
}

export const getWeek = (weekAbbr) => {
  const result = []
  for (let i = 0; i < weekAbbr.length; i++) {
    result.push(<span key={i + 1}>{weekAbbr[i]}</span>)
  }
  return result
}

export const getYears = (minDate, maxDate) => {
  const allYears = []
  const totalYears = (maxDate.getFullYear() - minDate.getFullYear()) + DATEPICKER_CONSTANTS.DATE_OFFSET
  for (let i = 0; i < totalYears; i++) {
    allYears.push(allYears.length !== 0 ? allYears[i - 1] + 1 : minDate.getFullYear())
  }

  return allYears
}

export const convertDateToString = (selected) => {
  let month = selected.getMonth() + DATEPICKER_CONSTANTS.DATE_OFFSET
  let day = selected.getDate()
  const year = selected.getFullYear()
  if (month < DATEPICKER_CONSTANTS.TWO_DIGITS) {
    month = `0${month}`
  }
  if (day < DATEPICKER_CONSTANTS.TWO_DIGITS) {
    day = `0${day}`
  }
  return `${month}/${day}/${year}`
}

export const convertDateToLocaleString = (selected) => selected.toLocaleString('en-us', { weekday: 'short', month: 'short', day: 'numeric' })

export const validDate = (date) => {
  let isValid = date.length === DATEPICKER_CONSTANTS.FULL_DATE_LENGTH
  try {
    new Date(date).toISOString()
  } catch (error) {
    isValid = false
  }
  return isValid
}

export const cleanInputString = (inputString) => {
  const dateArr = inputString.split('/').map((el, i) => {
    if (i === 2 && el.length < 4) {
      if (el.length === 2) {
        // TODO: Update this code before 2100
        return `20${el}`
      }
    }
    if (el.length < 2 && i !== 2) {
      return `0${el}`
    }
    return el
  })

  return dateArr.join('/')
}

/** Constants **/

export const CALENDAR_CONSTANTS = {
  MAX_DAYS_IN_MONTH: 35,
  NO_EXTRA_WEEK: 0,
  EXTRA_WEEK: 7,
  WEEKDAYS_OFFSET: 6,
  JANUARY_OFFSET: 0,
  DECEMBER_OFFSET: 11,
  ANIMATION_TIMING: 550,
}

export const DATEPICKER_CONSTANTS = {
  FULL_DATE_LENGTH: 10,
  DATE_OFFSET: 1,
  TWO_DIGITS: 10,
  FIRST_DIVIDER_INDEX: 2,
  SECOND_DIVIDER_INDEX: 5,
  FIRST_DATE_LENGTH: 3,
  DELETE_KEY: 8,
  SLASH_KEY: 191,
  TAB_KEY: 9,
  ENTER_KEY: 13,
  LEFT_ARROW: 37,
  RIGHT_ARROW: 39,
  DROPDOWN_HEIGHT: 458, // height of the calendar + 15px buffer
}

export const PRESETS_CONSTANTS = {
  DAYS_7: 6,
  DAYS_30: 29,
  MONTHS_3: 3,
  MONTHS_6: 6,
  MONTHS_18: 18,
  YEARS_1: 1,
  YEARS_2: 2,
}
