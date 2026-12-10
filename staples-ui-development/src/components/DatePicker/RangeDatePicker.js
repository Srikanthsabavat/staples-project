import PropTypes from 'prop-types'
import React, { useState, useEffect, useRef } from 'react'
import ErrorSquareIcon from '../../icons/error-square'
import { useOnClickOutside } from '../../utility/helpers'
import { Calendar } from './Calendar'
import {
  convertDateToString,
  validDate,
  cleanInputString,
  DATEPICKER_CONSTANTS,
} from './DateUtilities'
import { Locale } from './Locale'
import { Presets } from './Presets'
import {
  RangeDatePickerContainer,
  RangeInput,
  InputTitle,
  DateInput,
  ErrorContainer,
  ErrorLabel,
} from './RangeDatePicker.styles'

export const RangeDatePicker = ({
  customCSS = null,
  dateFrom = new Date(),
  dateTo = new Date(),
  errorMessage = '',
  locale = 'en_US',
  onSelect = () => { },
  size,
  minDate = new Date(new Date().setFullYear(new Date().getFullYear() - 2)),
  maxDate = new Date(new Date().setFullYear(new Date().getFullYear())),
  showPresets = true,
  disable = { from: false, to: false },
  ...rest
}) => {
  const rangeDateRef = useRef(null)
  const dateFromRef = useRef(null)
  const dateToRef = useRef(null)
  const [selectedDateFrom, setSelectedDateFrom] = useState(dateFrom)
  const [selectedDateTo, setSelectedDateTo] = useState(dateTo)
  const [inputValue, setInputValue] = useState(!disable.from ? convertDateToString(dateFrom) : convertDateToString(dateTo))
  const [isCustom, setIsCustom] = useState(
    dateFrom.getTime() !== dateTo.getTime()
  )
  const [errorMSG, setErrorMSG] = useState(errorMessage)
  const [currentFocus, setCurrentFocus] = useState(!disable.from ? dateFromRef.current : dateToRef.current)
  const [isMounted, setIsMounted] = useState(false)

  const handleSelectedDate = (date, input) => {
    setIsCustom(true)
    if (!isMounted) setIsMounted(true)

    // Toggle focus and update selected dates based on input field
    if (input === 'dateFrom') {
      const newDate = new Date(date)
      const numericDateTo = selectedDateTo.getTime()
      // date is supposed to be the FROM date
      if (newDate.getTime() > numericDateTo) {
        setSelectedDateFrom(selectedDateTo)
        setSelectedDateTo(newDate)
      } else {
        setSelectedDateFrom(newDate)
      }
      setInputValue(convertDateToString(newDate))
      setCurrentFocus(dateToRef.current)
      dateToRef.current.focus()
    } else if (!disable.from && disable.to) {
      setCurrentFocus(dateFromRef.current)
      dateFromRef.current.focus()
    } else if (input === 'dateTo') {
      const newDate = new Date(date)
      const numericDateFrom = selectedDateFrom.getTime()
      // date is supposed to be the TO date
      if (newDate.getTime() < numericDateFrom) {
        setSelectedDateTo(selectedDateFrom)
        setSelectedDateFrom(newDate)
      } else {
        setSelectedDateTo(newDate)
      }
      setInputValue(convertDateToString(newDate))
      setCurrentFocus(dateFromRef.current)
      dateFromRef.current.focus()
    } else if (!disable.to && disable.from) {
      setCurrentFocus(dateToRef.current)
      dateToRef.current.focus()
    }

  }

  const handlePreset = (from, to) => {
    if (!isMounted) setIsMounted(true)

    setIsCustom(false)
    setSelectedDateFrom(from)
    setSelectedDateTo(to)
    handleOnBlur()
  }

  useOnClickOutside(rangeDateRef, () => handleOnBlur())

  const handleChange = (e) => {
    if (!isMounted) setIsMounted(true)

    if (!isCustom) {
      setIsCustom(true)
    }
    setInputValue(e.currentTarget.value)
  }

  const isFocused = (dateInputRef) => document.activeElement === dateInputRef

  const handleErrorMSG = (err) => {
    if (err) {
      setErrorMSG(err)
    }
    setTimeout(() => {
      setErrorMSG('')
    }, 5000)
  }

  const handleOnBlur = () => {
    const dateCleaned = cleanInputString(inputValue)
    const isValidDate = validDate(dateCleaned)

    if (inputValue === '' || !isValidDate) {
      setInputValue(
        isFocused(dateFromRef.current)
          ? convertDateToString(selectedDateFrom)
          : convertDateToString(selectedDateTo)
      )
      handleErrorMSG(errorMessage)
    } else {
      setInputValue(dateCleaned)
      setErrorMSG('')

      if (isFocused(dateToRef.current)) {
        // If focus is on "To" date input
        const fromDate = selectedDateFrom.getTime()
        const toDate = new Date(dateCleaned).getTime()
        if (toDate < fromDate) {
          // If "To" date is smaller than "From" date, update it
          setSelectedDateTo(new Date(selectedDateFrom))
          setInputValue(convertDateToString(selectedDateFrom))
        } else if (toDate > maxDate.getTime()) {
          // If "To" date is greater than maxDate, update it to maxDate
          setSelectedDateTo(new Date(maxDate))
          setInputValue(convertDateToString(maxDate))
        } else {
          // Update "To" date only if input value is a valid date
          setSelectedDateTo(new Date(dateCleaned))
        }
      } else if (isFocused(dateFromRef.current)) {
        // If focus is on "From" date input
        const selectedDate = new Date(dateCleaned)
        if (selectedDate < minDate) {
          // If selected date is less than "minDate" date
          setSelectedDateFrom(new Date(minDate))
          setInputValue(convertDateToString(minDate))
        } else if (selectedDate > maxDate) {
          // If selected date is greater than "maxDate" date
          setSelectedDateFrom(maxDate)
          setSelectedDateTo(maxDate)
          setInputValue(convertDateToString(selectedDate))
        } else if (selectedDate > selectedDateTo) {
          // If selected date is greater than "To" date, update "To" date
          setSelectedDateFrom(selectedDateTo)
          setSelectedDateTo(selectedDate)
          setInputValue(convertDateToString(selectedDate))
        } else {
          // Update "From" date only if input value is a valid date
          setSelectedDateFrom(selectedDate)
        }
      }
    }
  }

  const handleKeyPress = (e) => {
    switch (e.key) {
      case 'Tab':
      case 'Enter':
        handleOnBlur()
        return true
      case e.key <= 9 && e.key >= 0:
        return true
      case '/':
        if (inputValue.length < DATEPICKER_CONSTANTS.FIRST_DIVIDER_INDEX) {
          if (!isMounted) setIsMounted(true)

          setInputValue(`0${inputValue}${e.key}`)
          e.preventDefault()
        } else if (
          inputValue.length > DATEPICKER_CONSTANTS.FIRST_DIVIDER_INDEX &&
          inputValue.length < DATEPICKER_CONSTANTS.SECOND_DIVIDER_INDEX
        ) {
          if (!isMounted) setIsMounted(true)

          setInputValue(
            `${inputValue.substring(
              0,
              DATEPICKER_CONSTANTS.FIRST_DATE_LENGTH
            )}0${inputValue.substring(
              DATEPICKER_CONSTANTS.FIRST_DATE_LENGTH,
              DATEPICKER_CONSTANTS.FIRST_DATE_LENGTH + 1
            )}${e.key}`
          )
          e.preventDefault()
        }
        return false
      case 'ArrowRight':
      case 'ArrowLeft':
        return true
      default:
        break
    }
    return false
  }

  useEffect(() => {
    if (!disable.from && dateFromRef.current) {
      dateFromRef.current.focus()
    } else if (dateToRef.current) {
      dateToRef.current.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (
      inputValue.length === DATEPICKER_CONSTANTS.FULL_DATE_LENGTH &&
      validDate(inputValue)
    ) {
      if (isFocused(dateFromRef.current) && !disable.from) {
        setSelectedDateFrom(new Date(inputValue))
      } else if (isFocused(dateToRef.current) && !disable.to) {
        setSelectedDateTo(new Date(inputValue))
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue])

  useEffect(() => {
    if (isMounted) {
      onSelect(selectedDateFrom, selectedDateTo)
      setIsMounted(false)
    }

    if (disable.from) {
      setCurrentFocus(dateToRef.current)
      dateToRef.current.focus()
    } else if (disable.to) {
      setCurrentFocus(dateFromRef.current)
      dateFromRef.current.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onSelect, selectedDateFrom, selectedDateTo])

  const setFocus = (e) => {

    if (dateFromRef.current === e.target && !disable.from) {
      setCurrentFocus(e.target)
      setInputValue(convertDateToString(selectedDateFrom))
    } else if (dateToRef.current === e.target && !disable.to) {
      setCurrentFocus(e.target)
      setInputValue(convertDateToString(selectedDateTo))
    }
  }
  return (
    <RangeDatePickerContainer
      ref={rangeDateRef}
      size={size}
      customCSS={customCSS}
      {...rest}
      data-sui
    >
      {showPresets ? (
        <Presets
          isCustom={isCustom}
          presetHandler={handlePreset}
          size={size}
          locale={locale}
        />
      ) : (
        ''
      )}
      <RangeInput size={size}>
        <InputTitle>From</InputTitle>
        <DateInput
          aria-label='from date'
          maxLength={DATEPICKER_CONSTANTS.FULL_DATE_LENGTH}
          ref={dateFromRef}
          size={size}
          disabled={disable.from}
          aria-disabled={disable.from}
          onClick={(e) => setFocus(e)}
          onFocus={(e) => setFocus(e)}
          onChange={(e) => handleChange(e)}
          onKeyDown={(e) => handleKeyPress(e)}
          onBlur={() => handleOnBlur()}
          placeholder={Locale[locale].placeholder}
          tabIndex={0}
          value={
            currentFocus === dateFromRef.current && isCustom
              ? inputValue
              : convertDateToString(selectedDateFrom)
          }
        />
      </RangeInput>
      <RangeInput size={size}>
        <InputTitle>To</InputTitle>
        <DateInput
          aria-label='to date'
          maxLength={DATEPICKER_CONSTANTS.FULL_DATE_LENGTH}
          ref={dateToRef}
          size={size}
          disabled={disable.to}
          aria-disabled={disable.to}
          onClick={(e) => setFocus(e)}
          onFocus={(e) => setFocus(e)}
          onChange={(e) => handleChange(e)}
          onKeyDown={(e) => handleKeyPress(e)}
          onBlur={() => handleOnBlur()}
          placeholder={Locale[locale].placeholder}
          tabIndex={0}
          value={
            currentFocus === dateToRef.current && isCustom
              ? inputValue
              : convertDateToString(selectedDateTo)
          }
        />
      </RangeInput>
      <ErrorContainer
        errorMessage={errorMSG}
        size={size}
      >
        <ErrorSquareIcon
          color="color_red_600"
          size={18}
        />
        <ErrorLabel>{errorMSG}</ErrorLabel>
      </ErrorContainer>
      <Calendar
        dateFrom={selectedDateFrom}
        dateTo={selectedDateTo}
        minDate={minDate}
        maxDate={maxDate}
        currentInput={
          currentFocus === dateToRef.current && !disable.dateTo ? 'dateTo' : 'dateFrom'
        }
        onSelect={handleSelectedDate}
        locale={locale}
        size={size}
      />
    </RangeDatePickerContainer>
  )
}

/** Props **/

RangeDatePicker.propTypes = {
  customCSS: PropTypes.string,
  dateFrom: PropTypes.instanceOf(Date),
  dateTo: PropTypes.instanceOf(Date),
  errorMessage: PropTypes.string,
  id: PropTypes.string,
  locale: PropTypes.oneOf(['en_US']),
  onSelect: PropTypes.func,
  size: PropTypes.oneOf(['sm', 'lg', 'xs']).isRequired,
  minDate: PropTypes.instanceOf(Date),
  maxDate: PropTypes.instanceOf(Date),
  showPresets: PropTypes.bool,
  disable: PropTypes.object,
}
