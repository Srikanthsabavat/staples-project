import PropTypes from 'prop-types'
import React, { useState, useEffect } from 'react'
import { useCustomKeypress } from '../../utility/CustomHooks'
import { stopProp } from '../../utility/helpers'
import {
  RadioGroupWrapper,
  Input,
  CustomRadio,
  RadioWrapper,
  LabelWrapper,
  RadioIcon,
  RadioContentWrapper,
} from './Radio.styles'

export function Radio({
  selectedValue = null,
  size = 'lg',
  ariaLabel = '',
  role = 'radio',
  tabIndex = 0,
  variant = 'light',
  options,
  onChange = null,
  id = '',
  customCSS = null,
  fontWeight = 'normal',
  orientation = 'vertical',
  ...rest
}) {

  const [selected, setSelected] = useState(selectedValue)
  const [isOption, setIsOption] = useState(options)
  const [isAnyOptionChecked, setIsAnyOptionChecked] = useState(false)

  const optRef = []

  useEffect(() => {
    setSelected(selectedValue)
  }, [selectedValue])

  useEffect(() => {
    setIsOption(options)
  }, [options])

  useEffect(() => {
    const anyChecked = isOption.some((option) => option.value === selected || option.id === selected)
    setIsAnyOptionChecked(anyChecked)
  }, [isOption, selected])

  const clickHandler = (e, index) => {
    stopProp(e)
    const selectedValToSend = isOption[index].value
    setSelected(isOption[index].value)
    setIsOption(isOption)
    if (onChange) {
      onChange(selectedValToSend, index)
    }
  }

  const setRef = (ref) => {
    optRef.push(ref)
  }

  const { handleKeypressEvent } = useCustomKeypress({
    itemList: isOption,
    clickHandler,
    optRef,
  })

  return (
    <RadioGroupWrapper
      role="radiogroup"
      id={id}
      customCSS={customCSS}
      orientation={orientation}
      {...rest}
      data-sui
    >
      <Input
        name="Radio"
        value={selected ?? ''}
        type="hidden"
      />
      {isOption &&
        isOption.map((option, index) => {
          const isChecked = selected === option.value || selected === option.id
          return (
            <CustomRadio
              onClick={(e) => clickHandler(e, index)}
              onKeyDown={(e) =>
                handleKeypressEvent({
                  e,
                  index,
                  isDisabled: option.disabled,
                })
              }
              {...(option.disabled && { 'aria-disabled': true })}
              id={option.id}
              tabIndex={tabIndex ?? ((isChecked || (!isAnyOptionChecked && index === 0)) ? 0 : -1)}
              disableOutline={tabIndex === -1}
              aria-label={ariaLabel}
              role={role}
              aria-checked={isChecked}
              disabled={option.disabled}
              key={option.id || index}
              ref={setRef}
            >
              <RadioContentWrapper variant={variant}>
                <RadioWrapper>
                  <RadioIcon
                    selected={isChecked}
                    error={option.error}
                    variant={variant}
                    disabled={option.disabled}
                  />
                </RadioWrapper>
                <LabelWrapper
                  size={size}
                  disabled={option.disabled}
                  variant={variant}
                  fontWeight={fontWeight}
                >
                  {option.text}
                </LabelWrapper>
              </RadioContentWrapper>
            </CustomRadio>
          )
        })}
    </RadioGroupWrapper>
  )
}

Radio.propTypes = {
  selectedValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  size: PropTypes.oneOf(['lg', 'sm']),
  ariaLabel: PropTypes.string,
  role: PropTypes.string,
  tabIndex: PropTypes.number,
  variant: PropTypes.oneOf(['light', 'dark', 'gray']),
  options: PropTypes.array.isRequired,
  onChange: PropTypes.func,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  fontWeight: PropTypes.oneOf(['normal', 'lighter', 'bold']),
  orientation: PropTypes.oneOf(['vertical', 'horizontal']),
}
