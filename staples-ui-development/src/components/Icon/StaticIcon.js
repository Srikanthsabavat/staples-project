import PropTypes from 'prop-types'
import React, { useContext } from 'react'
import { ThemeContext } from 'styled-components'
import { AnimatedIcon } from './AnimatedIcon'
import { Double } from './DoubleIcon.styles'
import { brandColor, InnerCircle, Svg } from './Icon.styles'

const iconPropTypes = {
  animation: PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']),
  backgroundColor: PropTypes.string,
  block: PropTypes.bool,
  color: PropTypes.string,
  customCSS: PropTypes.string,
  disabled: PropTypes.bool,
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  stopAnimation: PropTypes.bool,
  title: PropTypes.string,
}

function SvgDefinition({ definition, block, color, size, title, ...rest }) {
  const theme = useContext(ThemeContext) || {}
  const accessibilityProps = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }
  const strokeColors = definition.strokeColors || null
  const strokeWidth = definition.strokeWidth || null
  const width = definition.width || `${size}px`
  const height = definition.height || `${size}px`
  const resolvedStrokeColor = (strokeColor) => (strokeColor === 'currentColor' ? brandColor(color, theme) : strokeColor)

  return (
    <Svg
      viewBox={definition.viewHeight ? `0 0 ${definition.viewWidth} ${definition.viewHeight}` : '0 0 40 40'}
      block={block}
      focusable={false}
      {...accessibilityProps}
      style={definition.style || null}
      size={size}
      height={height}
      width={width}
      color={color}
      {...rest}
      data-sui
    >
      {title ? <title>{title}</title> : null}
      <g fillRule="evenodd">
        {definition.paths.map((path, index) => (
          <path
            key={index}
            d={path}
            fill={definition.pathColors ? definition.pathColors[index] : 'inherit'}
            stroke={strokeColors && strokeColors[index] ? resolvedStrokeColor(strokeColors[index]) : undefined}
            strokeWidth={strokeWidth && strokeWidth[index] ? strokeWidth[index] : undefined}
          />
        ))}
      </g>
    </Svg>
  )
}

function DoubleDefinition({ definition, backgroundColor, color, customCSS, disabled, size, title, ...rest }) {
  const accessibilityProps = title ? { role: 'img', 'aria-label': title } : {}
  const iconColor = (index) => (definition.colors ? definition.colors[index] : color || 'color_icon_primary')

  return (
    <Double
      customCSS={customCSS}
      disabled={disabled}
      size={size}
      {...accessibilityProps}
      {...rest}
      data-sui
    >
      <StaticIcon
        definition={definition.icons[0]}
        size={size}
        color={iconColor(0)}
      />
      {definition.middle ? (
        <InnerCircle
          data-sui
          size={size * definition.middle.size}
          top={size * definition.middle.top}
          left={size * definition.middle.left}
          background={backgroundColor || definition.middle.background}
        />
      ) : null}
      <StaticIcon
        definition={definition.icons[1]}
        size={size}
        color={iconColor(1)}
      />
    </Double>
  )
}

export function StaticIcon({ definition, animation = null, backgroundColor = null, block = false, color = 'color_icon_primary', customCSS = null, disabled = false, size = 40, stopAnimation = false, title = null, ...rest }) {
  const currentIcon =
    definition.type === 'double' ? (
      <DoubleDefinition
        definition={definition}
        backgroundColor={backgroundColor}
        color={color}
        customCSS={customCSS}
        disabled={disabled}
        size={size}
        title={title}
        {...rest}
      />
    ) : (
      <SvgDefinition
        definition={definition}
        block={block}
        color={color}
        {...(disabled ? { disabled: true } : {})}
        size={size}
        title={title}
        {...rest}
      />
    )

  return animation == null ? (
    currentIcon
  ) : (
    <AnimatedIcon
      data-sui
      animation={animation}
      stopAnimation={stopAnimation}
    >
      {currentIcon}
    </AnimatedIcon>
  )
}

SvgDefinition.propTypes = {
  ...iconPropTypes,
  definition: PropTypes.shape({
    height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    pathColors: PropTypes.arrayOf(PropTypes.string),
    paths: PropTypes.arrayOf(PropTypes.string).isRequired,
    strokeColors: PropTypes.arrayOf(PropTypes.string),
    strokeWidth: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.number, PropTypes.string])),
    viewHeight: PropTypes.number,
    viewWidth: PropTypes.number,
    width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  }).isRequired,
}

DoubleDefinition.propTypes = {
  ...iconPropTypes,
  definition: PropTypes.shape({
    colors: PropTypes.arrayOf(PropTypes.string),
    icons: PropTypes.arrayOf(PropTypes.object).isRequired,
    middle: PropTypes.shape({
      background: PropTypes.string,
      left: PropTypes.number,
      size: PropTypes.number,
      top: PropTypes.number,
    }),
    type: PropTypes.oneOf(['double']).isRequired,
  }).isRequired,
}

StaticIcon.propTypes = {
  ...iconPropTypes,
  definition: PropTypes.object.isRequired,
}

export { iconPropTypes }
