import PropTypes from 'prop-types'
import React, {
  useState,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react'
import AccountIcon from '../../icons/account'
import CheckIcon from '../../icons/check'
import SharedUserIcon from '../../icons/shared-user'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { ToggleContext, useCustomContext } from '../../utility/useCustomContext'
import { iconSize } from './Toggle.config'
import {
  StyledToggleContainer,
  StyledToggleText,
  StyledToggleButton,
  StyledToggleDot,
  StyledToggleSquare,
  StyledToggleSquareDiv,
  SquareToggle,
} from './Toggle.styles'

const ToggleInner = ({
  size = 'md',
  disabled = false,
  selected = false,
  onSelected = () => {},
  children = null,
  ariaLabel = '',
  id = '',
  customCSS = null,
  variant = 'round',
  leftText = '',
  rightText = '',
  withIcon = true,
  onChange = () => {},
}, ref) => {

  const [isChecked, setIsChecked] = useState(selected)
  const leftTextRef = useRef()
  const rightTextRef = useRef()
  const [widthSquare, setWidthSquare] = useState(null)

  const handleToggle = (e) => {
    if (e?.preventDefault) {
      e.preventDefault()
      e.stopPropagation()
    }
    setIsChecked(!isChecked)
    // why 2 callbacks??
    typeof onSelected === 'function' && onSelected(!isChecked)
    if (onChange) onChange(e, !isChecked)
  }

  const keyPressHandler = (e) => {
    const key = getEventKey(e)
    if (key === CANON_TO_EVENT_KEY.enter || key === CANON_TO_EVENT_KEY.space) {
      e.preventDefault()
      handleToggle(e)
    }
  }

  useEffect(() => {
    if (variant === 'square') {
      setWidthSquare(
        !isChecked
          ? leftTextRef?.current?.offsetWidth
          : rightTextRef?.current?.offsetWidth
      )
    }
  }, [isChecked, variant])

  useEffect(() => {
    setIsChecked(selected)
  }, [selected])

  useImperativeHandle(
    ref,
    () => ({
      setChecked: (next, fireCallbacks = false, e = {}) => {
        setIsChecked(next)
        if (fireCallbacks) {
          typeof onSelected === 'function' && onSelected(next)
          onChange && onChange(e, next)
        }
      },
      toggle: (e = {}) => {
        handleToggle(e)
      },
      getChecked: () => isChecked,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isChecked, onSelected, onChange]
  )

  return (
    <ToggleContext.Provider
      value={{
        ariaLabel,
        keyPressHandler,
        isChecked,
        size,
        disabled,
        selected,
        onSelected,
        variant,
        leftText,
        rightText,
        withIcon,
        leftTextRef,
        rightTextRef,
        widthSquare,
      }}
    >
      <StyledToggleContainer
        data-sui
        onClick={!disabled ? handleToggle : ()=>{}}
        id={id}
        customCSS={customCSS}
        variant={variant}
      >
        {children}
      </StyledToggleContainer>
    </ToggleContext.Provider>
  )
}

const ToggleButton = () => {
  const {
    ariaLabel,
    disabled,
    keyPressHandler,
    isChecked,
    size,
    variant,
    leftText,
    rightText,
    withIcon,
    leftTextRef,
    rightTextRef,
    widthSquare,
  } = useCustomContext(ToggleContext)
  let ariaLabelText

  
  if (ariaLabel !== '') {
    if (!disabled) {
      ariaLabelText = `${ariaLabel}`
    } else {
      ariaLabelText = `${ariaLabel}, disabled`
    }
  } else {
    ariaLabelText = ''
  }
  return (
    <StyledToggleButton
      data-sui
      role="switch"
      tabIndex={!disabled ? '0' : '-1'}
      onKeyDown={keyPressHandler}
      disabled={disabled}
      aria-checked={isChecked}
      aria-label={ariaLabelText}
      data-checked={isChecked}
      size={size}
      variant={variant}
    >
      {variant === 'round' ? (
        <>
          {isChecked && size !== 'sm' && (
            <CheckIcon
              color={!disabled ? 'color_white' : 'color_black'}
              size={iconSize}
            />
          )}
          <StyledToggleDot
            data-checked={isChecked}
            disabled={disabled}
            size={size}
          />
        </>
      ) : (
        <>
          <StyledToggleSquare size={size}>
            <StyledToggleSquareDiv
              isChecked={!isChecked}
              size={size}
              ref={leftTextRef}
            >
              {withIcon && (
                <AccountIcon
                  color="color_black"
                  size={iconSize}
                />
              )}
              <span>{leftText}</span>
            </StyledToggleSquareDiv>
            <StyledToggleSquareDiv
              isChecked={isChecked}
              size={size}
              disabled={disabled}
              ref={rightTextRef}
            >
              {withIcon && (
                <SharedUserIcon
                  color={disabled ? 'color_gray_300' : 'color_black'}
                  size={20}
                />
              )}
              <span>{rightText}</span>
            </StyledToggleSquareDiv>
            <SquareToggle
              isChecked={!isChecked}
              size={size}
              widthSquare={widthSquare}
            />
          </StyledToggleSquare>
        </>
      )}
    </StyledToggleButton>
  )
}

const ToggleText = ({ children = null }) => {
  const { disabled, size, variant } = useCustomContext(ToggleContext)

  return (
    <>
      {variant === 'round' && (
        <StyledToggleText
          data-sui
          disabled={disabled}
          size={size}
        >
          {children}
        </StyledToggleText>
      )}
    </>
  )
}

/** Attach statics to forwarded component */
export const Toggle = Object.assign(forwardRef(ToggleInner), {
  Button: ToggleButton,
  Text: ToggleText,
})

Toggle.propTypes = {
  selected: PropTypes.bool,
  size: PropTypes.oneOf(['md', 'sm']),
  onSelected: PropTypes.func,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  ariaLabel: PropTypes.string,
  id: PropTypes.string,
  customCSS: PropTypes.string,
  variant: PropTypes.oneOf(['round', 'square']),
  leftText: PropTypes.string,
  rightText: PropTypes.string,
  withIcon: PropTypes.bool,
}

ToggleText.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
}
