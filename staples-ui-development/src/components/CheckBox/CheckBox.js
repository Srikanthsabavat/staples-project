import PropTypes from 'prop-types'
import React, { useState, useEffect } from 'react'
import CheckIcon from '../../icons/check'
import CheckFilledIcon from '../../icons/check-filled'
import CheckOutlineIcon from '../../icons/check-outline'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import {
  CheckBoxWrpper,
  Input,
  CustomCheckBox,
  IconWrapper,
  LabelWrapper,
  IconGroup,
  SecondIcon,
  UnCheckedIcon,
} from './CheckBox.styles'

export function CheckBox({
  isChecked = false,
  size = 'lg',
  customLabelCSS = null,
  disabled = false,
  label = '',
  id = null,
  customCSS = null,
  className = 'custom-checkbox',
  ariaLabel = '',
  error = false,
  tabIndex = 0,
  variant = 'light',
  onChange = null,
  name = 'checkbox',
  isRequired = false,
  onBlur,
  ...rest
}) {
  const [selected, setSelected] = useState(isChecked)

  const clickHandler = (e) => {
    if (e.preventDefault) {
      e.preventDefault()
      e.stopPropagation()
    }
    if (disabled) return
    const isSelectedVal = !selected
    setSelected(isSelectedVal)
    if (onChange) {
      //ECUF-9799
      e.target = e.target || {}
      e.target.value = isSelectedVal
      onChange(e, isSelectedVal, name)
    }
  }

  const keyPressHandler = (e) => {
    if (disabled) return
    if (getEventKey(e) === CANON_TO_EVENT_KEY.space || getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      clickHandler(e)
    } else if (getEventKey(e) === CANON_TO_EVENT_KEY.up || getEventKey(e) === CANON_TO_EVENT_KEY.down) {
      e.preventDefault()
      const direction = getEventKey(e) === CANON_TO_EVENT_KEY.up ? -1 : 1 // -1 for up, 1 for down
      const checkboxes = document.querySelectorAll('.' + className + ':not([disabled])')
      const currentIndex = Array.from(checkboxes).findIndex(
        (checkbox) => checkbox === e.target
      )
      const newIndex = currentIndex + direction
      if (newIndex >= 0 && newIndex < checkboxes.length) {
        checkboxes[newIndex].focus()
      } else if (newIndex === checkboxes.length) {
        // If focus is on the last element, move to the first element
        checkboxes[0].focus()
      } else if (newIndex < 0) {
        // If focus is on the first element, move to the last element
        checkboxes[checkboxes.length - 1].focus()
      }
    }
  }

  useEffect(() => {
    setSelected(isChecked)
  }, [isChecked])

  const handleBlur = (e) => {
    if (onBlur) {
      onBlur(e, selected)
    }
  }

  const colorName = error
    ? 'brand_primary'
    : variant === DARK
    ? 'color_white'
    : disabled
    ? 'color_gray_400'
    : ''

  return (
    <CheckBoxWrpper
      {...rest}
      data-sui
    >
      <Input
        name={name}
        value={selected}
        type="hidden"
      />
      <CustomCheckBox
        onClick={clickHandler}
        onKeyDown={keyPressHandler}
        {...(disabled && { 'aria-disabled': true })}
        id={id}
        className={className}
        tabIndex={disabled ? -1 : tabIndex}
        aria-label={ariaLabel}
        role="checkbox"
        aria-checked={selected}
        disabled={disabled}
        customCSS={customCSS}
        onBlur={handleBlur}
      >
        <IconWrapper>
          <IconGroup>
            {selected ? (
              <>
                <span>
                  <CheckFilledIcon
                    size={16}
                    color={colorName || 'color_blue_500'}
                  />
                </span>
                <SecondIcon>
                  <CheckIcon
                    size={16}
                    color={variant === DARK ? 'color_blue_500' : 'color_white'}
                  />
                </SecondIcon>
              </>
            ) : (
              <UnCheckedIcon disabled={disabled}>
                <CheckOutlineIcon
                  size={16}
                  color={colorName || 'dark_gray'}
                />
              </UnCheckedIcon>
            )}
          </IconGroup>
        </IconWrapper>
        <LabelWrapper
          customLabelCSS={customLabelCSS || ''}
          size={size}
          disabled={disabled}
          variant={variant}
        >
          {isRequired && <span aria-hidden>*</span>}
          {label}
        </LabelWrapper>
      </CustomCheckBox>
    </CheckBoxWrpper>
  )
}

const DARK = 'dark'

CheckBox.propTypes = {
  isChecked: PropTypes.bool,
  size: PropTypes.oneOf(['lg', 'sm']),
  disabled: PropTypes.bool,
  label: PropTypes.string,
  id: PropTypes.string,
  customCSS: PropTypes.string,
  customLabelCSS: PropTypes.string,
  className: PropTypes.string,
  ariaLabel: PropTypes.string,
  error: PropTypes.bool,
  tabIndex: PropTypes.number,
  variant: PropTypes.oneOf(['light', 'dark']),
  onChange: PropTypes.func,
  name: PropTypes.string,
  isRequired: PropTypes.bool,
}
