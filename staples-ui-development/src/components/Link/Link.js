import LinkTag from '@ecuf/common/lib/components/link'
import PropTypes from 'prop-types'
import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { StyledLink } from './Link.styles'

export const Link = forwardRef(function Link({
  size = 'md',
  href = null,
  ariaLabel = '',
  target = '_self',
  role = 'link',
  onClick = () => { },
  color = 'color_blue_500',
  underline = false,
  rel = null,
  disabled = false,
  focusable = true,
  id = null,
  customCSS = null,
  children = null,
}, ref) {
  const linkContainerRef = useRef(null)
  const height = {
    'lg': 24,
    'md': 20,
    'sm': 18,
  }[size]

  useImperativeHandle(ref, () => (
    linkContainerRef.current?.querySelector('a') ||
    linkContainerRef.current?.querySelector('[aria-label]') ||
    linkContainerRef.current
  ))

  return (
    <StyledLink
      data-sui
      ref={linkContainerRef}
      size={size}
      color={color}
      underline={underline}
      disabled={disabled}
      id={id}
      customCSS={customCSS}
      style={{ minHeight: `${height}px` }}
    >
      {disabled ?
        <div
          {...(ariaLabel ? { 'aria-label': ariaLabel } : {})}
        >{children}</div> :
        <LinkTag
          href={href}
          {...(ariaLabel ? { 'aria-label': ariaLabel } : {})}
          role={role}
          tabIndex={focusable ? '0' : '-1'}
          onClick={onClick}
          target={target}
          onKeyPress={onClick}
          rel={rel}
        >
          {children}
        </LinkTag>}
    </StyledLink>
  )
})

Link.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  href: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  ariaLabel: PropTypes.string,
  onClick: PropTypes.func,
  target: PropTypes.oneOf(['_blank', '_self']),
  role: PropTypes.oneOf(['link', 'button']),
  color: PropTypes.oneOf(['color_blue_500', 'color_black', 'color_white', 'color_red_600']),
  underline: PropTypes.bool,
  rel: PropTypes.string,
  disabled: PropTypes.bool,
  focusable: PropTypes.bool,
  id: PropTypes.string,
  customCSS: PropTypes.string,
}
