import React, { useRef, useEffect } from 'react'
import MiniCaretDownIcon from '../../../icons/mini-caret-down'
import MiniCaretUpIcon from '../../../icons/mini-caret-up'
import { useCustomContext, QuantityContext } from '../../../utility/useCustomContext'
import { Button } from '../../Button/Button'
import { DropDownBtn, QtyNumber } from '../Quantity.styles'

export const DropDown = () => {
  const { value, changeInput, showQtyButton, dropDownRef, width, size, ...rest } = useCustomContext(QuantityContext)

  const didMountDropDown = useRef(false)
  const listboxId = `${rest.id || 'quantity'}-listbox`

  const openDropdown = () => {
    if (showQtyButton && value > rest.DROPDOWN_MAX) {
      changeInput()
      return
    }

    rest.setOpen(!rest.open)
    if (rest.dropdownDirection === 'auto') {
      dropdownMenuPosition()
    } else {
      rest.setDropdownPosition(rest.dropdownDirection)
    }
  }

  const dropdownMenuPosition = () => {
    const pageHeight = window && window.innerHeight
    const qtyBtnPosition = rest.wrapperRef && rest.wrapperRef.current ? rest.wrapperRef.current.getBoundingClientRect() : false
    const dropdownMenuRef = rest.optionRef && rest.optionRef.current ? rest.optionRef.current : false
    if (qtyBtnPosition && dropdownMenuRef) {
      rest.setDropdownPosition((pageHeight - qtyBtnPosition.bottom) > (dropdownMenuRef.clientHeight + qtyBtnPosition.bottom) ? 'down' : 'up')
    }
  }

  const isOpenKey = (key) => (
    key === 'Enter' ||
    key === ' ' ||
    key === 'Spacebar' ||
    key === 'Space' ||
    key === 'ArrowDown' ||
    key === 'ArrowUp'
  )

  const handleTriggerClick = () => {
    if (!rest.disabled) {
      openDropdown()
    }
  }

  const handleKeyDown = (e) => {
    if (rest.disabled) return

    if (isOpenKey(e.key)) {
      e.preventDefault()
      e.stopPropagation()

      if (!rest.open) {
        openDropdown()
      } else if (rest.optionRef && rest.optionRef.current) {
        rest.optionRef.current.focus()
      }

      return
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault()
        rest.setOpen(false)
        break
      case 'Tab':
        rest.setOpen(false)
        break
      default:
        break
    }
  }

  useEffect(() => {
    if (didMountDropDown.current) {
      if (!rest.open && dropDownRef.current) {
        dropDownRef.current.focus()
      }
    } else {
      didMountDropDown.current = true
    }
  }, [rest.open, dropDownRef])

  if (showQtyButton) {
    return (
      <Button
        data-sui
        variant='primary'
        size="sm"
        iconPosition="right"
        ref={dropDownRef}
        width={width ? width : '129px'}
        tabIndex={!rest.disabled ? '0' : '-1'}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        customCSS={size === 'md'
          ? 'padding: 8px; margin: 8px 0;'
          : 'padding: 5px 8px; margin: 8px 0;'
        }
        onKeyDown={handleKeyDown}
        onKeyDownCapture={handleKeyDown}
        disabled={rest.disabled}
        aria-expanded={rest.open}
        errorMessage={rest.errorMessage}
        onClick={handleTriggerClick}
        aria-label={`${value}, in cart. Update quantity`}
      >
        {rest.open ? <MiniCaretUpIcon /> : <MiniCaretDownIcon />}
        {`${value} in cart`}
      </Button>
    )
  }

  return (
    <DropDownBtn
      data-sui
      ref={dropDownRef}
      tabIndex={!rest.disabled ? '0' : '-1'}
      role="button"
      aria-haspopup="listbox"
      aria-controls={listboxId}
      onClick={handleTriggerClick}
      onKeyDown={handleKeyDown}
      onKeyDownCapture={handleKeyDown}
      disabled={rest.disabled}
      aria-expanded={rest.open}
      errorMessage={rest.errorMessage}
      size={size}
      aria-label={`${value}, ${rest.open ? 'Expanded' : 'Collapsed'} ${rest.ariaLabels.dropdownBtn || 'Dropdown menu button'}, ${rest.ariaLabels.component || 'quantity selector'}`}
    >
      <QtyNumber
        onClick={(e) => {
          e.stopPropagation()
          if (!rest.disabled) changeInput()
        }}
        size={size}
        disabled={rest.disabled}
      >
        {value}
      </QtyNumber>
      {rest.open ? (
        <MiniCaretUpIcon
          size={32}
          color="color_gray_600"
          title="qty-dropdown-arrow"
        />
      ) : (
        <MiniCaretDownIcon
          size={32}
          color="color_gray_600"
          title="qty-dropdown-arrow"
        />
      )}
    </DropDownBtn>
  )
}
