import PropTypes from 'prop-types'
import React, { useRef, useState, useEffect } from 'react'
import CloseIcon from '../../icons/close'
import { stopProp } from '../../utility/helpers'
import { ErrorMessage } from '../ErrorMessage/ErrorMessage'

import {
  TextAreaWrapper,
  TextAreaLabel,
  TextAreaComp,
  ButtonWrapper,
  Button,
  CountTextBox,
} from './TextArea.styles'

export function TextArea({
  name = 'text-area',
  placeholder = '',
  height = null,
  maxLength = null,
  disabled = false,
  isRequired = false,
  label = '',
  id = null,
  customCSS = null,
  onChange = () => { },
  onBlur = () => { },
  errorMsg = null,
  labelBGColor = 'white',
  ariaLabel = '',
  value = '',
  clearClickHandler = () => { },
}) {

  const textAreaRef = useRef()
  const [rightPadding, setRightPadding] = useState('3px')
  const [val, setVal] = useState(value)

  const changePadding = () => {
    if (
      textAreaRef.current &&
      textAreaRef.current.clientHeight < textAreaRef.current.scrollHeight
    ) {
      setRightPadding('15px')
    } else {
      setRightPadding('3px')
    }
  }
  const clearTextArea = (e) => {
    textAreaRef.current.value = ''
    setVal('')
    setRightPadding('3px')
    clearClickHandler()
    if (onChange) {
      onChange.call(this, e, e.currentTarget.value)
    }
  }

  const handleChange = (e) => {
    stopProp(e)
    let textAreaStr = e.currentTarget.value
    if (maxLength && textAreaStr) {
      textAreaStr = textAreaStr.substring(0, maxLength)
    }
    setVal(textAreaStr)

    if (onChange) {
      onChange.call(this, e, e.currentTarget.value)
    }
    changePadding()
  }

  useEffect(() => {
    setVal(value)
    changePadding()
  }, [value])

  const handleBlur = (e) => {
    stopProp(e)
    if (onBlur) {
      onBlur.call(this, e, e.currentTarget.value)
    }
  }

  return (
    <>
      <TextAreaWrapper
        data-sui
        id={id}
        customCSS={customCSS}
      >
        {label && (
          <TextAreaLabel
            htmlFor={name}
            disabled={disabled}
            labelBGColor={labelBGColor}
          >
            {label}
            {isRequired && <span aria-hidden>*</span>}
          </TextAreaLabel>
        )}
        <TextAreaComp
          ref={textAreaRef}
          error={errorMsg}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          id={name}
          cols={textWidth}
          height={height}
          {...(isRequired && {
            required: true,
            'aria-required': true,
          })}
          {...(ariaLabel && {
            'aria-label': ariaLabel,
          })}
          {...(placeholder && { placeholder })}
          style={{ height: `${height}px` }}
          {...(disabled && { disabled: true })}
          maxLength={maxLength}
          value={val}
        />
        {!disabled && (
          <ButtonWrapper rightPadding={rightPadding}>
            <Button
              aria-label="Clear text area value"
              onClick={clearTextArea}
              type="button"
            >
              <CloseIcon
                size={16}
                color="color_icon_subtle"
              />
            </Button>
          </ButtonWrapper>
        )}
        {(maxLength && (!disabled || val.length > 0)) && (
          <CountTextBox
            tabIndex={0}
            aria-label={`characters to ${val.length} / ${maxLength} text`}
            role="status"
          >
            <span aria-hidden={true}>
              {val.length}/{maxLength}
            </span>
          </CountTextBox>
        )}
      </TextAreaWrapper>
      {errorMsg && <ErrorMessage>{errorMsg}</ErrorMessage>}
    </>
  )
}

//constants
const textWidth = 180

TextArea.propTypes = {
  name: PropTypes.string,
  placeholder: PropTypes.string,
  height: PropTypes.number,
  maxLength: PropTypes.number,
  isRequired: PropTypes.bool,
  disabled: PropTypes.bool,
  label: PropTypes.string,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  errorMsg: PropTypes.string,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  labelBGColor: PropTypes.string,
  ariaLabel: PropTypes.string,
  value: PropTypes.string,
  clearClickHandler: PropTypes.func,
}
