import PropTypes from 'prop-types'
import React, { useContext } from 'react'
import { ThemeContext } from 'styled-components'
import NumberIcon from '../../icons/number'
import { validIcons, specialIcons } from '../../styles/iconRegistry'
import { exists } from '../../utility/helpers'
import { AnimatedIcon } from './AnimatedIcon'
import { DoubleIcon } from './DoubleIcon'
import { brandColor, Svg } from './Icon.styles'
// eslint-disable-next-line import/no-cycle

/**
 * @deprecated Use an individual module from staples-ui/dist/icons. For runtime
 * selection, consumers must use their own explicit map of direct modules.
 */

export function Icon({
  name,
  block = false,
  size = 40,
  children = 0,
  color = 'color_icon_primary',
  disabled = false,
  animation = null,
  stopAnimation = false,
  title = null,
  ...rest
}) {
  const theme = useContext(ThemeContext)
  const accessibilityProps = title ? {
    role: 'img',
    'aria-label': title,
  } : {
    'aria-hidden': true,
  }
  // Generic unrecoginized icon
  let currentIcon = <Icon
    name="no-image"
    color="color_icon_primary"
    size={size}
    title={title}
  />
  if (name === 'number') {
    // Special icons
    currentIcon = (
      <NumberIcon
        {...rest}
        color={color}
        size={size}
        title={title}
      >
        {children}
      </NumberIcon>
    )
  }
  if (Object.keys(specialIcons).includes(name)) {
    // Double icon
    currentIcon = <DoubleIcon
      name={name}
      size={size}
      color={color}
      disabled={disabled}
      title={title}
      {...rest}
    />
  }
  if (exists(validIcons[name])) {
    const strokeColors = exists(validIcons[name].strokeColors) ? validIcons[name].strokeColors : null
    const strokeWidth = exists(validIcons[name].strokeWidth) ? validIcons[name].strokeWidth : null
    const width = exists(validIcons[name].width) ? validIcons[name].width : `${size}px`
    const height = exists(validIcons[name].height) ? validIcons[name].height : `${size}px`
    const resolvedStrokeColor = (strokeColor) =>
      strokeColor === 'currentColor' ? brandColor(color, theme) : strokeColor
    currentIcon = (
      // Normal icon
      <Svg
        viewBox={
          exists(validIcons[name].viewHeight)
            ? `0 0 ${validIcons[name].viewWidth} ${validIcons[name].viewHeight}`
            : '0 0 40 40'
        }
        block={block}
        focusable={false}
        {...accessibilityProps}
        style={exists(validIcons[name].style) ? validIcons[name].style : null}
        size={size}
        height={height}
        width={width}
        color={color}
        {...rest}
        data-sui
      >
        {title ? <title>{title}</title> : null}
        <g fillRule="evenodd">
          {validIcons[name].paths.map((path, index) => (
            <path
              key={index}
              d={path}
              fill={
                exists(validIcons[name].pathColors)
                  ? validIcons[name].pathColors[index]
                  : 'inherit'
              }
              stroke={strokeColors && strokeColors[index] ? resolvedStrokeColor(strokeColors[index]) : undefined}
              strokeWidth={strokeWidth && strokeWidth[index] ? strokeWidth[index] : undefined}
            />
          ))}
        </g>
      </Svg>
    )
  }
  return (
    animation != null ?
      <AnimatedIcon
        data-sui
        animation={animation}
        stopAnimation={stopAnimation}
      >{currentIcon}</AnimatedIcon> : currentIcon
  )
}

/* Props */

Icon.displayName = 'Icon'

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  block: PropTypes.bool,
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  color: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  disabled: PropTypes.bool,
  animation: PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']),
  stopAnimation: PropTypes.bool,
  title: PropTypes.string,
}
