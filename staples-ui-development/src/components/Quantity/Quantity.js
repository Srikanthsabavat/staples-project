import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import { useOnClickOutside } from '../../utility/helpers'
import { QuantityContext } from '../../utility/useCustomContext'
import { Wrapper } from './Quantity.styles'
import { Container, QtyInput } from './sub-components'

/** Component **/

export const Quantity = forwardRef(({
  defaultValue = 1,
  inputOnly = false,
  id = '',
  customCSS = null,
  showPricing = false,
  pricingGroup = [],
  width = '',
  showQtyButton = false,
  name = '',
  label = 'Quantity',
  minValue = 1,
  maxValue = 9999,
  increment = 1,
  dropdownDirection = 'auto',
  dropdownHeight = '40vh',
  disabled = false,
  size = 'md',
  onQuantitySelect = () => { },
  ariaLabels = {
    dropdownBtn: 'Dropdown menu button',
    moreBtn: 'Select quantity over ',
    selectedOption: 'Checked',
    input: 'Enter quantity',
    component: 'quantity selector',
  },
  errorPosition = 'bottom',
  errorMessages = {
    increment: 'Quantity must be in increments of ',
    max: 'Max qty=',
    min: 'Min qty=',
  },
  dropdownAlignment = 'left',
  onQuantityUpdater = () => { },
  ...rest
}, ref) => {
  const [value, setValue] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isInput, setIsInput] = useState(
    inputOnly || (!showQtyButton && defaultValue > DROPDOWN_MAX)
  )
  const [dropdownPosition, setDropdownPosition] = useState(dropdownDirection)
  const [isUserInput, setIsUserInput] = useState(false)
  const wrapperRef = useRef(null)
  const optionRef = useRef(null)
  const inputRef = useRef(null)
  const dropDownRef = useRef()
  const previousValueRef = useRef(defaultValue)

  useOnClickOutside(wrapperRef, () => setOpen(false))

  useImperativeHandle(ref, () => ({
    updateValue: val => {
      setValue(val)
      previousValueRef.current = val
      setIsInput(inputOnly || (!showQtyButton && val > DROPDOWN_MAX))
    },
    focus: () => {
      if (inputOnly || (!showQtyButton && value > DROPDOWN_MAX)) {
        inputRef.current.focus()
      } else {
        dropDownRef.current.focus()
      }
    },
  }))

  useEffect(() => {
    setValue(defaultValue)
    previousValueRef.current = defaultValue
    setIsInput(inputOnly || (!showQtyButton && defaultValue > DROPDOWN_MAX))
    setIsUserInput(false)
  }, [defaultValue, inputOnly, showQtyButton])

  useEffect(() => {
    setDropdownPosition(dropdownDirection)
  }, [dropdownDirection])

  const changeValue = (num) => {
    setValue(num)
    previousValueRef.current = num
    onQuantitySelect(num)
  }

  const changeInput = () => {
    previousValueRef.current = value
    setIsInput(true)
    setOpen(false)
    setIsUserInput(true)
  }

  const handleQuantityUpdater = (num) => {
    const updaterResult = onQuantityUpdater(num)

    if (showQtyButton) {
      const resetToButtonState = () => {
        setValue(num)
        previousValueRef.current = num
        setIsInput(false)
        setIsUserInput(false)
        setOpen(false)
      }

      if (updaterResult && typeof updaterResult.then === 'function') {
        updaterResult.then(resetToButtonState)
      } else {
        resetToButtonState()
      }
    }

    return updaterResult
  }

  return (
    <QuantityContext.Provider
      value={{
        value,
        setValue,
        isInput,
        setIsInput,
        setIsUserInput,
        isUserInput,
        inputOnly,
        errorMessage,
        setErrorMessage,
        open,
        setOpen,
        changeValue,
        dropdownPosition,
        setDropdownPosition,
        wrapperRef,
        optionRef,
        inputRef,
        dropDownRef,
        previousValueRef,
        DROPDOWN_MAX,
        ERROR_TTL,
        changeInput,
        showPricing,
        pricingGroup,
        width,
        showQtyButton,
        name,
        label,
        minValue,
        maxValue,
        increment,
        dropdownDirection,
        dropdownHeight,
        disabled,
        size,
        onQuantitySelect,
        ariaLabels,
        errorPosition,
        errorMessages,
        dropdownAlignment,
        onQuantityUpdater: handleQuantityUpdater,
        ...rest,
      }}
    >
      <Wrapper
        data-sui
        id={id}
        customCSS={customCSS}
        width={width}
        showQtyButton={showQtyButton}
      >
        <Container>
          <QtyInput />
        </Container>
      </Wrapper>
    </QuantityContext.Provider>
  )
})

Quantity.propTypes = {
  name: PropTypes.string,
  label: PropTypes.string,
  inputOnly: PropTypes.bool,
  defaultValue: PropTypes.number,
  minValue: PropTypes.number,
  maxValue: PropTypes.number,
  ariaLabels: PropTypes.object,
  increment: PropTypes.number,
  errorMessages: PropTypes.object,
  errorPosition: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  onQuantitySelect: PropTypes.func,
  dropdownDirection: PropTypes.oneOf(['up', 'down', 'auto']),
  dropdownHeight: PropTypes.string,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(['xs', 'sm', 'md']),
  dropdownAlignment: PropTypes.oneOf(['left', 'right']),
  customCSS: PropTypes.string,
  id: PropTypes.string,
  showPricing: PropTypes.bool,
  pricingGroup: PropTypes.arrayOf(PropTypes.shape({
    from: PropTypes.number.isRequired,
    price: PropTypes.number,
    priceLabel: PropTypes.string,
    /** String names are deprecated; pass a rendered direct icon element instead. */
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
    message: PropTypes.string,
    /** @deprecated Set size on the rendered pricing icon instead. */
    iconSize: PropTypes.number,
    /** @deprecated Set color on the rendered pricing icon instead. */
    iconColor: PropTypes.string,
  })),
  width: PropTypes.string,
  showQtyButton: PropTypes.bool,
  onQuantityUpdater: PropTypes.func,
}

/*** Global Constants ***/
const ERROR_TTL = 3000
const DROPDOWN_MAX = 30
