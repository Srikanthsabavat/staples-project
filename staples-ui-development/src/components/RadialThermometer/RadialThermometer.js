import PropTypes from 'prop-types'
import React from 'react'
import CheckIcon from '../../icons/check'
import { colors } from '../../styles/colors'
import { tokens } from '../../styles/tokens'
import {
  RadialWrapper,
  Radial,
  Text,
  Circle,
  SubText,
  Label,
} from './RadialThermometer.styles'

const getColor = (colorName) => colorName === 'brand'
  ? tokens.brand_primary
  : tokens[colorName] || colors[colorName]

/** Component **/
const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  }
}

const describeArc = (x, y, radius, startAngle, endAngle) => {
  const start = polarToCartesian(x, y, radius, endAngle)
  const end = polarToCartesian(x, y, radius, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  const d = [
    'M',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
  ]
  if (endAngle > 357) d.push('Z')
  return d.join(' ')
}

const findAngle = (percent) => {
  const result = percent === 100 ? 99.9 : percent === 0 ? 0.1 : percent
  return result * 3.6
}

export function RadialThermometer({
  size = 'lg',
  variant = 'percent',
  amount = 0,
  total = 100,
  subtext = 'to go',
  color = 'brand_primary',
  ariaLabel = null,
  label = null,
  id = '',
  customCSS = null,
  ...rest
}) {

  const ICON_SIZES = {
    xxl: 120,
    xl: 90,
    lg: 60,
    sm: 35,
    xs: 35,
  }

  const iconSize = ICON_SIZES[size]
  const amountLeft = (total - amount).toFixed(2)

  const complete = amount === total
  const percent = variant === DOLLAR ? (amount / total) * 100 : amount

  const pathArc = describeArc(
    sizeWidth[size].x,
    sizeWidth[size].y,
    sizeWidth[size].radius,
    0,
    findAngle(percent)
  )

  return (
    <RadialWrapper
      {...rest}
      data-sui
      id={id}
      customCSS={customCSS}
    >
      {label && <Label aria-label={label}>{label}</Label>}
      <Radial
        size={size}
        {...(!label && { 'aria-label': ariaLabel })}
      >
        <Circle
          size={size}
          aria-hidden
        >
          {complete ? (
            <CheckIcon
              size={iconSize}
              color="color_black"
            />
          ) : (
            <Text size={size}>
              {variant === DOLLAR ? `$${amountLeft}` : `${amount}%`}
              {variant === DOLLAR && size !== EXTRA_SMALL && subtext ? (
                <SubText size={size}>{subtext}</SubText>
              ) : null}
            </Text>
          )}
        </Circle>
        <svg
          version="1.1"
          aria-hidden
          focusable={false}
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            strokeWidth={sizeWidth[size].stroke}
            fill="none"
          >
            <path
              id="arc1"
              d={pathArc}
              stroke={getColor(color)}
            />
          </g>
        </svg>
      </Radial>
    </RadialWrapper>
  )
}

/* constants */
const DOLLAR = 'dollar'
const EXTRA_SMALL = 'xs'
const sizeWidth = {
  xxl: {
    radius: 107.5,
    x: 120,
    y: 120,
    width: 240,
    container: 240,
    stroke: 25,
  },
  xl: {
    radius: 89.5,
    x: 100,
    y: 100,
    width: 200,
    container: 200,
    stroke: 21,
  },
  lg: {
    radius: 67.5,
    x: 75,
    y: 75,
    width: 150,
    container: 150,
    stroke: 15,
  },
  sm: {
    radius: 42.5,
    x: 45,
    y: 45,
    width: 90,
    container: 90,
    stroke: 5,
  },
  xs: {
    radius: 26,
    x: 28,
    y: 28,
    width: 56,
    container: 56,
    stroke: 4,
  },
}
RadialThermometer.propTypes = {
  size: PropTypes.oneOf(['xs', 'sm', 'lg', 'xl', 'xxl']),
  color: PropTypes.oneOf(['brand', 'brand_primary', 'color_green_600', 'color_blue_500', 'color_yellow_600']),
  variant: PropTypes.oneOf(['percent', 'dollar']),
  amount: PropTypes.number,
  total: PropTypes.number,
  subtext: PropTypes.oneOf(['left', 'to go', 'needed']),
  ariaLabel: PropTypes.string,
  label: PropTypes.string,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
