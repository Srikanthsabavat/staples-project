import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect } from 'react'
import CalendarIcon from '../../icons/calendar'
import DeliveryVehicleIcon from '../../icons/delivery-vehicle'
import ErrorSquareIcon from '../../icons/error-square'
import { useOnClickOutside, getInitialBreakpoint } from '../../utility/helpers'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { DeliveryButton } from '../Common-components/DeliveryButton'
import { Calendar } from './Calendar'
import {
  convertDateToString,
  validDate,
  cleanInputString,
  DATEPICKER_CONSTANTS,
  convertDateToLocaleString,
} from './DateUtilities'
import { Locale } from './Locale'
import {
  SingleCalendarContainer,
  SingleDateContainer,
  CalendarIconButton,
  SingleInputContainer,
  SingleDateInput,
  InputTitle,
  ErrorContainer,
  ErrorLabel,
} from './SingleDatePicker.styles'

export const SingleDatePicker = ({
  renderTrigger = null,
  blackoutDates = [],
  defaultDate = new Date(),
  dropdownDirection = 'down',
  errorMessage = '',
  locale = 'en_US',
  onSelect = () => { },
  selectOnBlur = true,
  title = '',
  minDate = new Date(new Date().setFullYear(new Date().getFullYear() - 2)),
  maxDate = new Date(new Date().setFullYear(new Date().getFullYear() + 2)),
  customCSS = '',
  singleDatePickerType = 'standard',
  icon: IconComponent = null,
  /**
   * @deprecated Use the `icon` prop with a direct icon component instead.
   */
  deliveryIcon = 'delivery-vehicle',
  textDisplay = 'enabled',
  warningMessage = '',
  lastDeliveryDate = null,
  primaryText = '',
  secondaryText = '',
  size = 'lg',
  align = 'left',
  isCenter = false,
  ...rest
}) => {
  const singleDateRef = useRef(null)

  //state
  const [selectedDate, setSelectedDate] = useState(defaultDate)
  const [selectedLastDate, setSelectedLastDate] = useState()
  const [dropdownPosition, setDropdownPosition] = useState(dropdownDirection)
  const [open, setOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [errorMSG, setErrorMSG] = useState(errorMessage)
  const restrictedDates = blackoutDates.map((item) => new Date(item))

  // Delivery state
  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )
  const [warningMSG, setWarningMSG] = useState(warningMessage)
  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState('')

  useOnClickOutside(singleDateRef, () => open && handleOnBlur())

  useEffect(() => {
    if (lastDeliveryDate) {
      setSelectedLastDate(convertDateToLocaleString(lastDeliveryDate))
    }
    if (defaultDate) {
      if (singleDatePickerType === 'delivery') {
        setSelectedDeliveryDate(convertDateToLocaleString(defaultDate))
        handleDeliverySelectedDate(defaultDate)
      } else {
        setInputValue(convertDateToString(defaultDate))
      }
    }
  }, [lastDeliveryDate, defaultDate, singleDatePickerType])

  // special case that removes onSelect, otherwise same as handleSelectedDate
  const handleDeliverySelectedDate = (selected) => {
    const selectedDateObj = new Date(selected)
    setSelectedDate(selectedDateObj)
    setInputValue(convertDateToString(selectedDateObj))
    setSelectedDeliveryDate(convertDateToLocaleString(selectedDateObj))
    setOpen(false)
    setWarningMSG('')
  }

  const handleSelectedDate = (selected) => {
    const selectedDateObj = new Date(selected)
    if (validateDateRange(selectedDateObj)) {
      setSelectedDate(selectedDateObj)
      setInputValue(convertDateToString(selectedDateObj))
      setSelectedDeliveryDate(convertDateToLocaleString(selectedDateObj))
      setOpen(false)
      setWarningMSG('')
      onSelect(selectedDateObj)
    }
  }

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  const handleErrorMSG = (err) => {
    if (err) {
      setErrorMSG(err)
    }
    setTimeout(() => {
      setErrorMSG('')
    }, 5000)
  }

  const validateDateRange = (dateCleaned) => {
    const inputDateObj = new Date(dateCleaned)
    return (
      inputDateObj >= minDate.setHours(0, 0, 0, 0) &&
      inputDateObj <= maxDate.setHours(0, 0, 0, 0)
    )
  }

  const handleOnBlur = () => {
    if (selectOnBlur) {
      if (inputValue !== convertDateToString(selectedDate)) {
        const dateCleaned = cleanInputString(inputValue)
        // numeric conversion for comparison
        const numericBlackoutDates = restrictedDates.map((date) =>
          date.setHours(0, 0, 0, 0)
        )
        const isValidDate =
          validDate(dateCleaned) &&
          !numericBlackoutDates.includes(
            new Date(dateCleaned).setHours(0, 0, 0, 0)
          ) &&
          validateDateRange(new Date(dateCleaned))

        if (inputValue === '' || !isValidDate) {
          handleErrorMSG(errorMessage)
          setInputValue(convertDateToString(selectedDate))
        } else {
          setInputValue(dateCleaned)
          setSelectedDate(new Date(dateCleaned))
          setErrorMSG('')
          onSelect(new Date(dateCleaned))
        }
      }
    }
    setOpen(false)
  }

  const handleChange = (e) => {
    setInputValue(e.currentTarget.value)
  }

  const handleOnBlurChange = (e) => {
    const inputtedDateObj = new Date(e?.currentTarget?.value)
    const inputtedDateTimeStamp = inputtedDateObj.getTime()
    if (
      inputtedDateTimeStamp >= minDate.setHours(0, 0, 0, 0) &&
      inputtedDateTimeStamp <= maxDate.setHours(0, 0, 0, 0)
    )
      setInputValue(e.currentTarget.value)
    else {
      setInputValue(convertDateToString(defaultDate))
      setSelectedDate(defaultDate)
      setSelectedDeliveryDate(convertDateToLocaleString(defaultDate))
      setOpen(false)
      setWarningMSG('')
    }
  }

  const handleKeyPress = (e) => {
    switch (e.key) {
      case 'Enter':
        handleOnBlur()
        return true
      case 'Escape':
        setOpen(false)
        break
      case e.key <= 9 || e.key >= 0:
        return true
      case '/':
        if (inputValue.length < DATEPICKER_CONSTANTS.FIRST_DIVIDER_INDEX) {
          setInputValue(`0${inputValue}${e.key}`)
          e.preventDefault()
        } else if (
          inputValue.length > DATEPICKER_CONSTANTS.FIRST_DIVIDER_INDEX &&
          inputValue.length < DATEPICKER_CONSTANTS.SECOND_DIVIDER_INDEX
        ) {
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
        break
      case 'ArrowRight':
      case 'ArrowLeft':
        return true
      default:
        break
    }
    return false
  }

  const handleOpen = (isOpen) => {
    if (dropdownPosition === 'auto') {
      calendarPosition()
    }
    setOpen(isOpen)
  }

  const calendarPosition = () => {
    const pageHeight = window && window.innerHeight
    const singleDateHeight =
      singleDateRef && singleDateRef.current
        ? singleDateRef.current.getBoundingClientRect()
        : false
    if (singleDateHeight) {
      setDropdownPosition(
        pageHeight - singleDateHeight.bottom >
          DATEPICKER_CONSTANTS.DROPDOWN_HEIGHT
          ? 'down'
          : 'up'
      )
    }

  }

  const calendarComponent = (
    <SingleCalendarContainer
      open={open}
      singleDatePickerType={singleDatePickerType}
      dropdownPosition={dropdownPosition === 'up'}
      align={align}
      isCenter={isCenter}
    >
      <Calendar
        blackoutDates={restrictedDates}
        dateSelected={selectedDate}
        onSelect={handleSelectedDate}
        datePickerTypes={singleDatePickerType}
        minDate={minDate}
        maxDate={maxDate}
        size={size}
        keyDown={handleKeyPress}
      />
    </SingleCalendarContainer>
  )
  return (
    <SingleDateContainer
      ref={singleDateRef}
      customCSS={customCSS}
      {...rest}
      data-sui
    >
      <SingleInputContainer isCenter={isCenter}>
        {singleDatePickerType === 'delivery' ? (
          <DeliveryButton
            label={title}
            open={open}
            disabledTitleText={textDisplay === 'disabled'}
            disabled={textDisplay !== 'enabled'}
            deliveryType={singleDatePickerType}
            isWarning={warningMSG !== ''}
            isDatePicker
            value={
              warningMSG ||
              (selectedLastDate
                ? `${secondaryText} ${selectedLastDate}`
                : '') ||
              secondaryText
            }
            nextDate={
              selectedDeliveryDate !== '' && !primaryText
                ? selectedDeliveryDate
                : primaryText
            }
            openDeliveryList={() => handleOpen(!open)}
            breakPoint={currentBreakpoint}
            icon={IconComponent || (deliveryIcon === 'delivery-vehicle' ? DeliveryVehicleIcon : null)}
            deliveryIcon={deliveryIcon}
            size={size}
            {...rest}
          />
        ) : (
          <>
            {title && <InputTitle>{title}</InputTitle>}
            {renderTrigger ? (
              renderTrigger({
                onClick: () => handleOpen(true),
                onFocus: () => handleOpen(true),
                onChange: (e) => handleChange(e),
                onBlur: (e) => handleOnBlurChange(e),
                onKeyDown: (e) => handleKeyPress(e),
              })
            ) : (
              <>
                <SingleDateInput
                  onClick={() => handleOpen(true)}
                  onFocus={() => handleOpen(true)}
                  onChange={(e) => handleChange(e)}
                  onKeyDown={(e) => handleKeyPress(e)}
                  placeholder={Locale[locale].placeholder}
                  value={inputValue}
                  role="combobox"
                  aria-haspopup="dialog"
                  aria-expanded={open}
                  data-testid="singledatapicker-date-input"
                />
                <CalendarIconButton
                  // onKeyDown={() => { }} // add onkeydown
                  onClick={() => handleOpen(!open)}
                >
                  <CalendarIcon
                    color="color_blue_500"
                    size={18}
                  />
                </CalendarIconButton>
              </>
            )}
          </>
        )}

        {calendarComponent}
      </SingleInputContainer>
      <ErrorContainer errorMessage={errorMSG}>
        <ErrorSquareIcon
          color="color_red_600"
          size={18}
        />
        <ErrorLabel>{errorMSG}</ErrorLabel>
      </ErrorContainer>
      <Breakpoint onBreakpointChange={breakpointCallback} />
    </SingleDateContainer>
  )
}
/** Props **/

SingleDatePicker.propTypes = {
  blackoutDates: PropTypes.arrayOf(Date),
  customCSS: PropTypes.string,
  defaultDate: PropTypes.instanceOf(Date),
  dropdownDirection: PropTypes.oneOf(['auto', 'down', 'up']),
  errorMessage: PropTypes.string,
  id: PropTypes.string,
  locale: PropTypes.oneOf(['en_US']),
  onSelect: PropTypes.func,
  selectOnBlur: PropTypes.bool,
  title: PropTypes.string,
  minDate: PropTypes.instanceOf(Date),
  maxDate: PropTypes.instanceOf(Date),
  icon: PropTypes.elementType,
  /** @deprecated Use `icon` with a direct icon component instead. */
  deliveryIcon: PropTypes.string,
  singleDatePickerType: PropTypes.oneOf(['standard', 'delivery']),
  textDisplay: PropTypes.oneOf(['disabled', 'enabled', 'partial']),
  warningMessage: PropTypes.string,
  primaryText: PropTypes.string,
  secondaryText: PropTypes.string,
  lastDeliveryDate: PropTypes.instanceOf(Date),
  size: PropTypes.oneOf(['sm', 'lg', 'xs']),
  align: PropTypes.oneOf(['left', 'right']),
  renderTrigger: PropTypes.func,
  isCenter: PropTypes.bool,
}
