/* eslint-disable no-unused-vars */
import find from 'lodash/find'
import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect, useMemo } from 'react'
import UnionIcon from '../../icons/union'
import {
  useOnClickOutside,
  getInitialBreakpoint,
  triggerEvent,
} from '../../utility/helpers'
import { getTypeAhead } from '../../utility/TypeAhead'
import { DropdownContext } from '../../utility/useCustomContext'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { DeliveryButton } from '../Common-components/DeliveryButton'
import { DropdownMenu } from '../Common-components/DropdownMenu'
import { ErrorMessage } from '../ErrorMessage/ErrorMessage'
import { DropdownButton } from './sub-components/DropdownButton'
import { DropdownContainer } from './sub-components/DropdownContainer'

export const Dropdown = ({
  options = null,
  withEditIcon,
  disabled = false,
  onEditIconClick,
  dropdownDirection = 'auto',
  dropdownHeight = '20vh',
  label = '',
  multilineLabel,
  defaultValue = '',
  onChange = () => {},
  onTypeAheadInputChange = () => {},
  id = '',
  customCSS = null,
  issortDropdown = false,
  align = 'left',
  isRequired = false,
  errorMsg = null,
  labelBGColor = 'color_white',
  icon: IconComponent = null,
  /**
   * @deprecated Use the `icon` prop with a direct icon component instead.
   */
  deliveryIcon = 'union',
  labelFontsize = '',
  labelFontfamily = 'motiva-light',
  placeholder = '',
  dropDownType = 'standard',
  size = 'md',
  height = '40px',
  isDefaultLoad = true,
  width = '230px',
  ariaLabel = 'Dropdown',
  onHoverDropdown = () => {},
  ...rest
}) => {

  const getOptionAriaText = (option) => {
    if (option === null || option === undefined) return ''

    if (typeof option === 'string' || typeof option === 'number') {
      return String(option)
    }

    if (typeof option === 'object') {
      if (option.ariaLabel) return String(option.ariaLabel)
      if (typeof option.text === 'string' || typeof option.text === 'number') return String(option.text)
    }

    return ''
  }

  const getCurrentValue = () => {
    let currentValue = ''
    if (defaultValue) {
      currentValue = find(options, (option) => {
        if (option instanceof Object) {
          return option.value === defaultValue
        }
        if (typeof option === 'number') {
          return option == defaultValue
        }
        return option?.toLowerCase() === defaultValue?.toLowerCase()
      })
    }
    return currentValue
  }

  const [open, setOpen] = useState(false)
  const [currValue, setCurrValue] = useState(getCurrentValue())
  const [dropdownPosition, setDropdownPosition] = useState(dropdownDirection)
  const [dropdownIndex, setDropdownIndex] = useState(0)
  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )

  const [filteredResults, setFilteredResults] = useState(false)
  const [filteredObj, setFilteredObj] = useState(false)
  const [inputValue, setInputValue] = useState('')

  useMemo(() => {
    if (dropDownType === 'typeAhead') {
      setFilteredResults(
        options.length > 0 && typeof options[0] === 'object'
          ? options.map((item) => item.text)
          : options
      )
      setFilteredObj(
        options.length > 0 && typeof options[0] === 'object' ? options : false
      )
    } else {
      setFilteredResults('')
      setFilteredObj('')
    }
  }, [options, dropDownType])

  const displayedOptions = useMemo(() => {
    return dropDownType === 'typeAhead'
      ? !filteredObj
        ? filteredResults
        : filteredObj
      : options
  }, [dropDownType, filteredObj, filteredResults, options])

  const wrapperRef = useRef(null)
  const dropdownRef = useRef(null)
  const inputRef = useRef(null)
  const deliveryButtonRef = useRef(null)
  const listboxIdRef = useRef(
    id
      ? `${id}-listbox`
      : `dropdown-listbox-${Math.random().toString(36).slice(2, 11)}`
  )

  let keysSoFar = ''
  let searchTimeout = null

  useOnClickOutside(wrapperRef, () => setOpen(false))

  const handleChange = (e) => {
    const newValue = e.target.value

    setOpen(true)
    setInputValue(newValue)
    setDropdownIndex(0)

    if (dropDownType === 'typeAhead') {
      onTypeAheadInputChange(e, newValue)
    }

    if (dropDownType === 'typeAhead' && currValue) {
      const currentText = currValue && currValue.text ? currValue.text : currValue
      if (currentText !== newValue) {
        setCurrValue('')
        onChange(e, '')
      }
    }

    getTypeaheadResults(newValue)
  }

  const getTypeaheadResults = (searchValue) => {
    let typeaheadResults = []
    if (filteredResults) {
      if (filteredObj) {
        const textArray = options.map((item) => item.text)
        typeaheadResults = getTypeAhead(textArray, searchValue)
        const filtered = options.filter((item) =>
          typeaheadResults.includes(item.text)
        )
        setFilteredObj(filtered)
      } else {
        typeaheadResults = getTypeAhead(options, searchValue)
      }
      setFilteredResults(typeaheadResults)
    }
  }

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  useEffect(() => {
    if (open) {
      if (!displayedOptions || displayedOptions.length === 0) {
        dropdownRef.current?.focus()
        return
      }

      const currentIndex = displayedOptions.indexOf(currValue)
      const nextIndex = currentIndex >= 0 ? currentIndex : 0

      if (dropDownType === 'typeAhead') {
        setDropdownIndex(nextIndex)
        focusItem(nextIndex)
        return
      }

      dropdownRef.current.focus()
      setDropdownIndex(nextIndex)
      focusItem(nextIndex)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, currValue, displayedOptions, dropDownType])

  const selectOption = (e, item) => {
    setOpen(false)
    changeValue(e, item)
    focusDropdownTrigger()
    if (dropDownType === 'typeAhead' && inputRef && inputRef.current) {
      inputRef.current.blur()
    }
  }

  const focusDropdownTrigger = () => {
    if (dropDownType === 'delivery') {
      deliveryButtonRef.current?.focus()
      return
    }

    wrapperRef.current?.focus()
  }

  const changeValue = (e, item) => {
    setCurrValue(item)
    setDropdownIndex(displayedOptions.indexOf(item))
    if (dropDownType === 'typeAhead') {
      const newInputValue = item && item.text ? item.text : item
      setInputValue(newInputValue)
      onTypeAheadInputChange(e, newInputValue)
    }
    onChange(e, item)
  }

  const openDropdown = (nextOpen = !open) => {
    if (nextOpen !== open) {
      setOpen(nextOpen)
    }
    if (nextOpen) {
      const currentIndex = displayedOptions.indexOf(currValue)
      setDropdownIndex(currentIndex >= 0 ? currentIndex : 0)
      if (dropdownDirection === 'auto') dropdownMenuPosition()
    }
  }

  const dropdownMenuPosition = () => {
    const pageHeight = window && window.innerHeight
    const dropdownBtnPosition =
      wrapperRef && wrapperRef.current
        ? wrapperRef.current.getBoundingClientRect()
        : false
    const dropdownMenuRef =
      dropdownRef && dropdownRef.current ? dropdownRef.current : false
    if (dropdownBtnPosition && dropdownMenuRef) {
      setDropdownPosition(
        pageHeight - dropdownBtnPosition.bottom >
          dropdownMenuRef.clientHeight + dropdownBtnPosition.bottom
          ? 'down'
          : 'up'
      )
    }
  }

  const filterOptions = (fOptions = [], filter, exclude = []) =>
    fOptions.filter((option) => {
      const matches =
        option &&
        typeof option !== 'object' &&
        option?.toLowerCase().indexOf(filter.toLowerCase()) === 0
      return matches && exclude.indexOf(option) < 0
    })

  const getIndexByLetter = (searchString, searchIndex) => {
    const orderedOptions = [
      ...options.slice(searchIndex),
      ...options.slice(0, searchIndex),
    ]

    const firstMatch = filterOptions(orderedOptions, searchString)[0]
    const allSameLetter = (array) =>
      array.every((letter) => letter === array[0])

    if (firstMatch) {
      return options.indexOf(firstMatch)
    }

    if (allSameLetter(searchString.split(''))) {
      const matches = filterOptions(orderedOptions, searchString[0])
      return options.indexOf(matches[0])
    }

    return -1
  }

  const getSearchString = (char) => {
    if (typeof searchTimeout === 'number') {
      window.clearTimeout(searchTimeout)
    }
    searchTimeout = window.setTimeout(() => {
      keysSoFar = ''
    }, 500)

    keysSoFar += char

    return keysSoFar
  }

  const findItemToFocus = (letter) => {
    if (dropDownType === 'standard') {
      const searchString = getSearchString(letter)
      const activeIndex = dropdownIndex + 1
      const searchIndex = getIndexByLetter(searchString, activeIndex)
      if (searchIndex >= 0) {
        setDropdownIndex(searchIndex)
      } else {
        window.clearTimeout(searchTimeout)
        keysSoFar = ''
      }
    }
  }

  const focusItem = (optionIndexValue) => {
    const root = dropdownRef?.current
    if (!root) return
    const findId = `#itemQty_${listboxIdRef.current}_${optionIndexValue}`
    const item = root.querySelector(findId)
    if (!item) {
      triggerEvent('dropdown-focus-error', {
        id,
        listboxId: listboxIdRef.current,
        optionIndex: optionIndexValue,
        selector: findId,
        message: 'Dropdown could not find the option element to focus.',
      })
      return
    }

    item.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    })
  }

  const isOptionDisabled = (option) => {
    return option && typeof option === 'object' && option?.disabled === true
  }

  const findNextEnabledIndex = (
    startIndex,
    direction,
    optionList = options
  ) => {
    if (!optionList || !Array.isArray(optionList) || optionList.length === 0) {
      return -1
    }
    let index = startIndex
    while (index >= 0 && index < optionList.length) {
      if (!isOptionDisabled(optionList[index])) {
        return index
      }
      index += direction
    }
    return -1
  }

  const handleKeyDown = (e) => {
    if (!e || !e.key) return
    if (disabled) return
    switch (e.key) {
      case 'Enter':
        if (
          open &&
          displayedOptions &&
          Array.isArray(displayedOptions) &&
          dropdownIndex >= 0 &&
          dropdownIndex < displayedOptions.length
        ) {
          selectOption(e, displayedOptions[dropdownIndex])
          e.preventDefault()
        } else {
          setOpen(true)
        }
        focusDropdownTrigger()
        break
      case ' ':
        if (dropDownType === 'typeAhead') {
          return
        }
        e.preventDefault()
        if (
          open &&
          displayedOptions &&
          Array.isArray(displayedOptions) &&
          dropdownIndex >= 0 &&
          dropdownIndex < displayedOptions.length
        ) {
          selectOption(e, displayedOptions[dropdownIndex])
        } else {
          setOpen(true)
        }
        focusDropdownTrigger()
        break
      case 'Tab':
        if (open) {
          setOpen(false)
          focusDropdownTrigger()
        }
        focusDropdownTrigger()
        break
      case 'Escape':
        setOpen(false)
        focusDropdownTrigger()
        break
      case 'ArrowUp':
        e.preventDefault()
        if (open) {
          const nextUpIndex = findNextEnabledIndex(
            dropdownIndex - 1,
            -1,
            displayedOptions
          )
          const index = nextUpIndex >= 0 ? nextUpIndex : dropdownIndex
          setDropdownIndex(index)
          focusItem(index)
          setOpen(true)
        } else {
          focusItem(dropdownIndex)
          setOpen(true)
        }
        break
      case 'ArrowDown':
        e.preventDefault()
        if (open) {
          const nextDownIndex = findNextEnabledIndex(
            dropdownIndex + 1,
            1,
            displayedOptions
          )
          const index = nextDownIndex >= 0 ? nextDownIndex : dropdownIndex
          setDropdownIndex(index)
          focusItem(index)
          setOpen(true)
        } else {
          focusItem(dropdownIndex)
          setOpen(true)
        }
        break
      case 'Home':
        if (open) {
          e.preventDefault()
          const firstEnabledIndex = findNextEnabledIndex(
            0,
            1,
            displayedOptions
          )
          if (firstEnabledIndex >= 0) {
            setDropdownIndex(firstEnabledIndex)
            focusItem(firstEnabledIndex)
          }
        }
        break
      case 'End':
        if (open && displayedOptions && Array.isArray(displayedOptions)) {
          e.preventDefault()
          const lastEnabledIndex = findNextEnabledIndex(
            displayedOptions.length - 1,
            -1,
            displayedOptions
          )
          if (lastEnabledIndex >= 0) {
            setDropdownIndex(lastEnabledIndex)
            focusItem(lastEnabledIndex)
          }
        }
        break
      case 'PageUp':
        if (open) {
          e.preventDefault()
          const targetUpIndex = Math.max(dropdownIndex - 10, 0)
          const pageUpIndex = findNextEnabledIndex(
            targetUpIndex,
            1,
            displayedOptions
          )
          if (pageUpIndex >= 0 && pageUpIndex < dropdownIndex) {
            setDropdownIndex(pageUpIndex)
            focusItem(pageUpIndex)
          }
        }
        break
      case 'PageDown':
        if (open && displayedOptions && Array.isArray(displayedOptions)) {
          e.preventDefault()
          const targetDownIndex = Math.min(
            dropdownIndex + 10,
            displayedOptions.length - 1
          )
          const pageDownIndex = findNextEnabledIndex(
            targetDownIndex,
            -1,
            displayedOptions
          )
          if (pageDownIndex >= 0 && pageDownIndex > dropdownIndex) {
            setDropdownIndex(pageDownIndex)
            focusItem(pageDownIndex)
          }
        }
        break
      default:
        findItemToFocus(e.key)
        break
    }
  }

  const getAriaLabel = () => {
    const selectedText = getOptionAriaText(currValue)

    if (dropDownType === 'typeAhead') {
      if (selectedText) {
        return `${ariaLabel}, selected option is ${selectedText}, type to filter options`
      }
      return `${ariaLabel}, no option selected, type to filter options`
    }

    if (selectedText) {
      return `${ariaLabel} button, selected option is ${selectedText}`
    }
    if (currValue) {
      return `${ariaLabel} button, option selected`
    }
    return `${ariaLabel} button, no option selected`
  }

  useEffect(() => {
    if (defaultValue && isDefaultLoad) {
      setCurrValue(
        find(options, (option) => {
          if (option instanceof Object) {
            return option.value === defaultValue
          }
          if (typeof option === 'number') {
            return option == defaultValue
          }
          return option?.toLowerCase() === defaultValue?.toLowerCase()
        })
      )
    }
  }, [defaultValue, options, isDefaultLoad])

  useEffect(() => {
    if (open && dropdownRef && dropdownRef.current) {
      dropdownRef.current.focus()
    }
    if (dropDownType === 'typeAhead' && open && inputRef && inputRef.current) {
      inputRef.current.focus()
    }
  }, [open, dropDownType])

  useEffect(() => {
    const defaultIndex = options.indexOf(currValue)
    if (defaultIndex > -1 && defaultIndex !== 0) {
      setDropdownIndex(defaultIndex)
    }
  }, [options, currValue])

  return (
    <DropdownContext.Provider
      value={{
        setOpen,
        wrapperRef,
        disabled,
        open,
        openDropdown,
        currValue,
        handleKeyDown,
        selectOption,
        dropdownIndex,
        dropdownPosition,
        dropdownRef,
        dropDownType,
        inputValue,
        filteredResults,
        dropdownDirection,
        isRequired,
        errorMsg,
        placeholder,
        size,
        listboxId: listboxIdRef.current,
        ...rest,
      }}
    >
      <DropdownContainer
        id={id}
        customCSS={customCSS}
      >
        {dropDownType === 'delivery' ? (
          <DeliveryButton
            label={label}
            open={open}
            disabled={disabled}
            value={currValue}
            listboxId={listboxIdRef.current}
            breakPoint={currentBreakpoint}
            handleKeyDown={handleKeyDown}
            openDeliveryList={openDropdown}
            issortDropdown={issortDropdown}
            icon={IconComponent || (deliveryIcon === 'union' ? UnionIcon : null)}
            deliveryIcon={deliveryIcon}
            {...rest}
            buttonRef={deliveryButtonRef}
          />
        ) : (
          <DropdownButton
            label={label}
            issortDropdown={issortDropdown}
            labelBGColor={labelBGColor}
            labelFontsize={labelFontsize}
            labelFontfamily={labelFontfamily}
            handleChange={handleChange}
            inputValue={inputValue}
            dropDownType={dropDownType}
            setOpen={setOpen}
            inputRef={inputRef}
            height={height}
            width={width}
            ariaLabel={getAriaLabel()}
            wrapperRef={wrapperRef}
            multilineLabel={multilineLabel}
            isRequired={isRequired}
            errorMsg={errorMsg}
            size={size}
            disabled={disabled}
            placeholder={placeholder}
            {...rest}
          />
        )}
        <DropdownMenu
          dropdownHeight={dropdownHeight}
          align={align}
          onEditIconClick={onEditIconClick}
          withEditIcon={withEditIcon}
          issortDropdown={issortDropdown}
          onHoverDropdown={onHoverDropdown}
          options={displayedOptions}
          size={size}
          {...rest}
          multilineLabel={multilineLabel}
        />
        {errorMsg && <ErrorMessage>{errorMsg}</ErrorMessage>}
        <Breakpoint onBreakpointChange={breakpointCallback} />
      </DropdownContainer>
    </DropdownContext.Provider>
  )
}

Dropdown.propTypes = {
  options: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.string,
        text: PropTypes.any,
        optionHTML: PropTypes.any,
        ariaLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        disabled: PropTypes.bool,
      })
    ),
  ]),
  disabled: PropTypes.bool,
  dropdownHeight: PropTypes.string,
  dropdownDirection: PropTypes.string,
  label: PropTypes.string,
  multilineLabel: PropTypes.bool,
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  onTypeAheadInputChange: PropTypes.func,
  id: PropTypes.string,
  customCSS: PropTypes.string,
  issortDropdown: PropTypes.bool,
  align: PropTypes.oneOf(['left', 'right']),
  isRequired: PropTypes.bool,
  errorMsg: PropTypes.string,
  labelBGColor: PropTypes.string,
  ariaLabel: PropTypes.string,
  icon: PropTypes.elementType,
  /** @deprecated Use `icon` with a direct icon component instead. */
  deliveryIcon: PropTypes.string,
  labelFontsize: PropTypes.string,
  labelFontfamily: PropTypes.oneOf(['motiva-light', 'motiva']),
  placeholder: PropTypes.string,
  dropDownType: PropTypes.oneOf(['standard', 'typeAhead', 'delivery']),
  size: PropTypes.oneOf(['sm', 'md']),
  height: PropTypes.string,
  isDefaultLoad: PropTypes.bool,
  width: PropTypes.string,
  onHoverDropdown: PropTypes.func,
}
