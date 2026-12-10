import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { CardWrapper } from './Card.styles'

/** Component **/

export function Card({
  padding = 'lg',
  margin = 0,
  borderRadius = 'lg',
  isHover = true,
  isClickable = true,
  isBorder = true,
  children = '',
  onClick = null,
  customCSS = null,
  backgroundColor = 'background_primary',
  id = null,
  ...rest
}) {
  const [isClicked, setClicked] = useState(false)

  const clickHandler = (e) => {
    setClicked(!isClicked)
    if (onClick) onClick(e)
  }

  const keyDownHandler = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.click()
    } else if (e.key === ' ') {
      e.preventDefault()
    }
  }

  const keyUpHandler = (e) => {
    if (e.key === ' ') {
      e.preventDefault()
      e.currentTarget.click()
    }
  }

  return (
    <CardWrapper
      id={id}
      padding={padding}
      margin={margin}
      borderRadius={borderRadius}
      isHover={isHover}
      isClickable={isClickable}
      isBorder={isBorder}
      backgroundColor={backgroundColor}
      customCSS={customCSS}
      isActive={isClickable && isClicked}
      {...rest}
      {
      ...isClickable && {
        role: 'button',
        tabIndex: '0',
        onClick: clickHandler,
        onKeyDown: keyDownHandler,
        onKeyUp: keyUpHandler,
      }
      }
      data-sui
    >
      {children}
    </CardWrapper>
  )
}

/** Props **/

Card.propTypes = {
  padding: PropTypes.oneOf(['lg', 'md', 'sm']),
  margin: PropTypes.number,
  borderRadius: PropTypes.oneOf(['lg', 'sm']),
  isHover: PropTypes.bool,
  isClickable: PropTypes.bool,
  isBorder: PropTypes.bool,
  children: PropTypes.node,
  onClick: PropTypes.func,
  customCSS: PropTypes.string,
  backgroundColor: PropTypes.string,
  id: PropTypes.string,
}
