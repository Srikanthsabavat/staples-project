import PropTypes from 'prop-types'
import React, { useState, useEffect, useRef } from 'react'
import CaretDownIcon from '../../icons/caret_down'
import CaretUpIcon from '../../icons/caret_up'
import CheckIcon from '../../icons/check'
import { PRESETS_CONSTANTS } from './DateUtilities'
import { Locale } from './Locale'
import {
  PresetsButton,
  IconContainer,
  PresetsContainer,
  PresetsList,
} from './Presets.styles'

export const Presets = ({
  isCustom = false,
  locale = 'en_US',
  presetHandler = () => { },
  size,
}) => {
  const today = new Date()
  const options = Locale[locale].presets
  const optionValues = Object.values(options)
  const presetsRef = useRef(null)
  const dropdownRef = useRef(null)
  const dropdownTriggerRef = useRef(null)
  const [selectedPreset, setSelectedPreset] = useState(options.today)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showPresetsList, setShowPresetsList] = useState(false)

  const focusDropdownTrigger = () => {
    if (
      dropdownRef.current &&
      dropdownTriggerRef.current &&
      dropdownRef.current.contains(document.activeElement)
    ) {
      dropdownTriggerRef.current.focus()
    }
  }

  const handleDateRange = (option) => {
    setShowPresetsList(false)
    focusDropdownTrigger()
    setCurrentIndex(
      optionValues[currentIndex] !== option
        ? optionValues.indexOf(option)
        : currentIndex
    )
    setSelectedPreset(option)
    const rangeDate = new Date()
    switch (option) {
      case options.last_7_days:
        rangeDate.setDate(rangeDate.getDate() - PRESETS_CONSTANTS.DAYS_7)
        presetHandler(rangeDate, today)
        break
      case options.last_30_days:
        rangeDate.setDate(rangeDate.getDate() - PRESETS_CONSTANTS.DAYS_30)
        presetHandler(rangeDate, today)
        break
      case options.last_3_months:
        rangeDate.setMonth(
          rangeDate.getMonth() - PRESETS_CONSTANTS.MONTHS_3,
          rangeDate.getDate()
        )
        presetHandler(rangeDate, today)
        break
      case options.last_6_months:
        rangeDate.setMonth(
          rangeDate.getMonth() - PRESETS_CONSTANTS.MONTHS_6,
          rangeDate.getDate()
        )
        presetHandler(rangeDate, today)
        break
      case options.last_1_year:
        rangeDate.setFullYear(
          rangeDate.getFullYear() - PRESETS_CONSTANTS.YEARS_1,
          rangeDate.getMonth(),
          rangeDate.getDate()
        )
        presetHandler(rangeDate, today)
        break
      case options.last_18_months:
        rangeDate.setMonth(
          rangeDate.getMonth() - PRESETS_CONSTANTS.MONTHS_18,
          rangeDate.getDate()
        )
        presetHandler(rangeDate, today)
        break
      case options.last_2_years:
        rangeDate.setFullYear(
          rangeDate.getFullYear() - PRESETS_CONSTANTS.YEARS_2,
          rangeDate.getMonth(),
          rangeDate.getDate()
        )
        presetHandler(rangeDate, today)
        break
      case options.today:
        presetHandler(today, today)
        break
      default:
        break
    }
  }

  function handleOutsideClick(event) {
    if (presetsRef.current && !presetsRef.current.contains(event.target)) {
      setShowPresetsList(false)
      focusDropdownTrigger()
    }
  }

  const handleOptionKeyDown = (e) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        handleDateRange(optionValues[currentIndex])
        e.preventDefault()
        break
      case 'ArrowUp': {
        setCurrentIndex(
          currentIndex - 1 >= 0 ? currentIndex - 1 : optionValues.length - 1
        )
        e.preventDefault()
        break
      }
      case 'ArrowDown': {
        setCurrentIndex(
          currentIndex + 1 < optionValues.length ? currentIndex + 1 : 0
        )
        e.preventDefault()
        break
      }
      case 'Escape':
        setShowPresetsList(false)
        focusDropdownTrigger()
        break
      default:
        break
    }
  }

  const handleDropdownKeydown = (e) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        handleDropdownOpen()
        e.preventDefault()
        break
      default:
        break
    }
  }

  const handleDropdownOpen = () => {
    const isOpening = !showPresetsList
    setShowPresetsList(isOpening)
    if (isOpening) {
      dropdownRef.current.firstChild.focus()
    }
  }

  useEffect(() => {
    if (size === 'sm' || size === 'xs') {
      document.addEventListener('mousedown', handleOutsideClick, false)
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick, false)
    }
  })

  useEffect(() => {
    if (isCustom) {
      setSelectedPreset(options.custom)
      setCurrentIndex(optionValues.length - 1)
    }
  }, [options.custom, optionValues.length, isCustom])

  const presetList = optionValues.map((item, index) => (
    <PresetsButton
      aria-selected={selectedPreset === item}
      highlight={currentIndex === index}
      key={index}
      onClick={() => handleDateRange(item)}
      onKeyDown={(e) => handleOptionKeyDown(e)}
      role="option"
      selected={item === selectedPreset}
      size={size}
      tabIndex={-1}
    >
      {selectedPreset === item ? (
        <IconContainer>
          <CheckIcon
            size={18}
          />
        </IconContainer>
      ) : null}
      {item}
    </PresetsButton>
  ))

  return size === 'lg' ? (
    <PresetsContainer
      data-sui
      size={size}
    >
      {optionValues.map((item, index) => (
        <PresetsButton
          role="button"
          key={index}
          onClick={() => handleDateRange(item)}
          selected={item === selectedPreset}
          aria-label={`${item}  ${item === selectedPreset ? 'Selected' : ''}`}
          highlight={currentIndex === index}
          tabIndex="0"
          onKeyDown={(e) => handleOptionKeyDown(e)}
          size={size}
        >
          {item}
        </PresetsButton>
      ))}
    </PresetsContainer>
  ) : (
    <PresetsContainer
      data-sui
      ref={presetsRef}
      size={size}
    >
      <PresetsButton
        aria-expanded={showPresetsList}
        aria-haspopup="listbox"
        aria-label={`Date range presets, ${selectedPreset}`}
        ref={dropdownTriggerRef}
        role="button"
        size={size}
        onClick={() => handleDropdownOpen()}
        tabIndex={0}
        onKeyDown={(e) => handleDropdownKeydown(e)}
      >
        <span>{selectedPreset}</span>
        {showPresetsList ? <CaretUpIcon
          color="dark_gray"
          size={14}
        /> : <CaretDownIcon
          color="dark_gray"
          size={14}
        />}
      </PresetsButton>
      <PresetsList
        aria-hidden={!showPresetsList}
        aria-label="Date range presets"
        role="listbox"
        ref={dropdownRef}
        open={showPresetsList}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setShowPresetsList(false)
          }
        }}
      >
        {presetList}
      </PresetsList>
    </PresetsContainer>
  )
}

Presets.propTypes = {
  isCustom: PropTypes.bool,
  locale: PropTypes.oneOf(['en_US']),
  presetHandler: PropTypes.func,
  size: PropTypes.oneOf(['xs', 'sm', 'lg']).isRequired,
}
