import PropTypes from 'prop-types'
import React, { forwardRef, useRef, useImperativeHandle } from 'react'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { StyledButton, StyledText } from './Button.styles'

/** Component **/

export const Button = forwardRef(({
  onClickHandler = () => { },
  disabled = false,
  variant = 'primary',
  size = 'md',
  children,
  type = 'button',
  id = null,
  customCSS = null,
  label = null,
  width = 'auto',
  preventDefault = true,
  className = null,
  iconOnly = false,
  selected = false,
  textColor = '',
  qtyBtn = false,
  onKeyDown = () => { },
  iconPosition = 'left',
  asLink = null,
  ...rest
}, ref) => {
  const buttonRef = useRef()
  const isLink = Boolean(asLink?.href)

  useImperativeHandle(ref, () => ({
    focus: () => {
      buttonRef.current.focus()
    },
  }))

  const keyPressHandler = (e) => {
    if (preventDefault && getEventKey(e) !== CANON_TO_EVENT_KEY.tab && type !== 'submit')
      e.preventDefault()
    if (getEventKey(e) === CANON_TO_EVENT_KEY.space || getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      onClickHandler(e)
    }
    if (onKeyDown) {
      onKeyDown(e)
    }
  }

  const clickHandler = (e) => {
    if (!isLink && preventDefault && getEventKey(e) !== CANON_TO_EVENT_KEY.tab && type !== 'submit')
      e.preventDefault()
    onClickHandler(e)
  }

  if (iconPosition === 'right') {
    const childrenArray = React.Children.toArray(children)
    const [first, second] = childrenArray
    const isIcon = (child) => child?.type?.isSuiIcon || /Icon$/.test(child?.type?.displayName || child?.type?.name || '')
    const icon = isIcon(first) ? first : second
    const label = icon === first ? second : first
    return (
      <StyledButton
        as={isLink ? 'a' : 'button'}
        href={isLink ? asLink.href : undefined}
        target={isLink ? asLink.target : undefined}
        rel={isLink ? asLink.rel : undefined}
        isLink={isLink}
        onClick={clickHandler}
        onKeyDown={keyPressHandler}
        tabIndex={disabled ? '-1' : '0'}
        ref={buttonRef}
        type={type}
        width={width}
        aria-label={label}
        disabled={disabled}
        selected={selected}
        {...(disabled && { 'aria-disabled': true })}
        variant={variant}
        size={size}
        id={id}
        className={className}
        customCSS={customCSS}
        iconOnly={iconOnly}
        qtyBtn={qtyBtn}
        iconPosition={iconPosition}
        {...rest}
        data-sui
      >
        <>
          <StyledText
            variant={variant}
            selected={selected}
            size={size}
            {...(disabled && { 'aria-disabled': true })}
            disabled={disabled}
            textColor={textColor}
          >
            {label}
          </StyledText>
          {icon}
        </>
      </StyledButton>
    )
  }

  return (
    <StyledButton
      as={isLink ? 'a' : 'button'}
      href={isLink ? asLink.href : undefined}
      target={isLink ? asLink.target : undefined}
      rel={isLink ? asLink.rel : undefined}
      isLink={isLink}
      onClick={(e) => clickHandler(e)}
      onKeyDown={(e) => keyPressHandler(e)}
      tabIndex={disabled ? '-1' : '0'}
      ref={buttonRef}
      type={type}
      width={width}
      aria-label={label}
      disabled={disabled}
      selected={selected}
      {...(disabled && { 'aria-disabled': true })}
      variant={variant}
      size={size}
      id={id}
      className={className}
      customCSS={customCSS}
      iconOnly={iconOnly}
      qtyBtn={qtyBtn}
      iconPosition={iconPosition}
      {...rest}
      data-sui
    >
      <StyledText
        variant={variant}
        selected={selected}
        size={size}
        {...(disabled && { 'aria-disabled': true })}
        disabled={disabled}
        textColor={textColor}
      >
        {children}
      </StyledText>
    </StyledButton>
  )
})

/** Constants **/

export const buttonVariants = [
  'primary',
  'secondary',
  'text',
  'reward',
  'outlined',
  'premium',
  'activate',
  'easyRewards',
]

/** Props **/

Button.propTypes = {
  disabled: PropTypes.bool,
  selected: PropTypes.bool,
  size: PropTypes.oneOf(['xs', 'sm', 'md']),
  variant: PropTypes.oneOf(buttonVariants),
  onClickHandler: PropTypes.func,
  onKeyDown: PropTypes.func,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  type: PropTypes.oneOf(['button', 'submit']),
  id: PropTypes.string,
  customCSS: PropTypes.string,
  width: PropTypes.string,
  label: PropTypes.string,
  preventDefault: PropTypes.bool,
  className: PropTypes.string,
  iconOnly: PropTypes.bool,
  textColor: PropTypes.string,
  qtyBtn: PropTypes.bool,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  asLink: PropTypes.shape({
    href: PropTypes.string.isRequired,
    target: PropTypes.string,
    rel: PropTypes.string,
  }),
}
