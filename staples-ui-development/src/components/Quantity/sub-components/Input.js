import React, { useEffect, useState } from 'react'
import CheckIcon from '../../../icons/check'
import MiniCloseIcon from '../../../icons/mini-close'
import { parsedInteger } from '../../../utility/helpers'
import {
  useCustomContext,
  QuantityContext,
} from '../../../utility/useCustomContext'
import { InputStyle, QtyButtonInputStyle, EditContainer, IconButton, InputWrapper } from '../Quantity.styles'

export const Input = () => {
  const { value, width, showQtyButton, onQuantityUpdater, ...rest } = useCustomContext(QuantityContext)
  const [inputValue, setInputValue] = useState(
    showQtyButton && (value === '' || value === null || value === undefined)
      ? rest.previousValueRef.current
      : value
  )

  useEffect(() => {
    if (!rest.inputOnly && rest.isUserInput) {
      rest.inputRef.current.focus()
    }
  }, [rest.inputOnly, rest.inputRef, rest.isUserInput])

  const onChange = (e) => {
    rest.setErrorMessage('')
    setInputValue(e.currentTarget.value)

    let userEnteredNum = parsedInteger(e.currentTarget.value)
    if (userEnteredNum > rest.maxValue) {
      userEnteredNum = rest.maxValue
      setInputValue(userEnteredNum)
      setErrMessage(`${rest.errorMessages.max}${rest.maxValue}`)
    }
    rest.setValue(userEnteredNum)
  }

  const setErrMessage = (errorMsg) => {
    if (errorMsg) {
      rest.setErrorMessage(errorMsg)
      setTimeout(() => rest.setErrorMessage(''), rest.ERROR_TTL)
    }
  }

  const inputOnBlur = () => {
    let userEnteredNum = 0
    let errorMsg
    const userValue = parsedInteger(inputValue)

    // is it above the min or max?
    if (userValue < rest.minValue) {
      userEnteredNum = rest.minValue
      errorMsg = `${rest.errorMessages.min}${rest.minValue}`
    } else if (userValue > rest.maxValue) {
      userEnteredNum = rest.maxValue
      errorMsg = `${rest.errorMessages.max}${rest.maxValue}`
    } else {
      userEnteredNum = userValue
    }

    // is it the correct rest.increment?
    if (
      (userEnteredNum - rest.minValue) % rest.increment !== 0 &&
      rest.increment !== 1 &&
      userEnteredNum !== rest.minValue
    ) {
      const adjustedIncrement =
        userEnteredNum - ((userEnteredNum - rest.minValue) % rest.increment)
      userEnteredNum =
        adjustedIncrement > rest.maxValue ? rest.maxValue : adjustedIncrement
      errorMsg = `${rest.errorMessages.increment}${rest.increment}`
    }

    // is it within the dropdown values?
    if (!rest.inputOnly && userEnteredNum <= rest.DROPDOWN_MAX)
      rest.setIsInput(false)

    // setting state
    setErrMessage(errorMsg)
    setInputValue(userEnteredNum)
    rest.changeValue(userEnteredNum)

    return userEnteredNum
  }

  const cancelSelection = () => {
    rest.setIsInput(false)
    rest.changeValue(rest.previousValueRef.current)
  }

  const applySelection = () => {
    const isEmptyValue = inputValue === '' || inputValue === null || inputValue === undefined

    if (showQtyButton && isEmptyValue) {
      cancelSelection()
      return
    }

    const validatedValue = inputOnBlur()
    onQuantityUpdater(validatedValue)
  }

  const handleKeyDownCommon = (e, options = {}) => {
    const { onEnter, onEscape } = options
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (onEnter) onEnter()
        break
      case 'Escape':
        if (onEscape) onEscape()
        break
      default:
        break
    }
  }

  const handleKeyDown = (e) => {
    handleKeyDownCommon(e, { onEnter: inputOnBlur })
  }

  const handleKeyDownButtonQuantity = (e) => {
    handleKeyDownCommon(e, { onEnter: applySelection, onEscape: cancelSelection })
  }

  const handleCancelButtonKeyDown = (e) => {
    handleKeyDownCommon(e, { onEnter: cancelSelection })
  }

  const handleApplyButtonKeyDown = (e) => {
    handleKeyDownCommon(e, { onEnter: applySelection })
  }

  if (showQtyButton) {
    return (
      <EditContainer
        data-sui
        width={width}
        showPricing={rest.showPricing}
        variant='primary'
      >
        <IconButton
          role='button'
          aria-label="Cancel Update quantity"
          tabIndex='0'
          onClick={cancelSelection}
          onKeyDown={handleCancelButtonKeyDown}
        >
          <MiniCloseIcon
            color='color_white'
            size={12}
          />
        </IconButton>
        <InputWrapper width={width}>
          <QtyButtonInputStyle
            ref={rest.inputRef}
            tabIndex={!rest.disabled ? '0' : '-1'}
            disabled={rest.disabled}
            aria-label='Enter new quantity'
            type="number"
            inputMode="numeric"
            size={rest.size}
            errorMessage={rest.errorMessage}
            onFocus={(e) => e.target.select()}
            onKeyDown={handleKeyDownButtonQuantity}
            onChange={onChange}
            value={inputValue}
          />
        </InputWrapper>
        <IconButton
          role='button'
          aria-label="Apply Update quantity"
          tabIndex='0'
          onClick={applySelection}
          onKeyDown={handleApplyButtonKeyDown}
        >
          <CheckIcon
            color='color_white'
            size={24}
          />
        </IconButton>
      </EditContainer>
    )
  }

  return (
    <InputStyle
      data-sui
      ref={rest.inputRef}
      tabIndex={!rest.disabled ? '0' : '-1'}
      disabled={rest.disabled}
      aria-label={rest.ariaLabels.input || 'Enter quantity'}
      type="text"
      size={rest.size}
      errorMessage={rest.errorMessage}
      onBlur={inputOnBlur}
      onFocus={(e) => e.target.select()}
      onKeyDown={handleKeyDown}
      onChange={onChange}
      value={inputValue}
    />
  )
}
