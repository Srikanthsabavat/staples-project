import PropTypes from 'prop-types'
import React, { useContext } from 'react'
import { ThemeContext } from 'styled-components'
import { Svg } from './Icon.styles'

export const logoPropTypes = {
  color: PropTypes.string,
  disabled: PropTypes.bool,
  height: PropTypes.number,
  width: PropTypes.number,
}

export function StaticLogo({ definition, height = null, width = null, color = 'color_icon_primary', disabled = false, ...rest }) {
  const theme = useContext(ThemeContext)?.name
  const newHeight = height || width * (definition.viewHeight / definition.viewWidth)
  const newWidth = width || height * (definition.viewWidth / definition.viewHeight)
  const pathColors = definition.pathColorsByTheme?.[theme] || definition.pathColorsByTheme?.default || definition.pathColors || null
  const strokeColors = definition.strokeColors || null
  const strokeWidth = definition.strokeWidth || null

  return (
    <Svg
      viewBox={`0 0 ${definition.viewWidth} ${definition.viewHeight}`}
      block="true"
      focusable={false}
      aria-hidden
      style={definition.style || null}
      color={color}
      height={newHeight}
      width={newWidth}
      disabled={disabled}
      {...rest}
      data-sui
    >
      <g fillRule="evenodd">
        {definition.paths.map((path, index) => (
          <path
            key={index}
            d={path}
            fill={pathColors !== null ? pathColors[index] : 'inherit'}
            stroke={strokeColors && strokeColors[index] ? strokeColors[index] : undefined}
            strokeWidth={strokeWidth && strokeWidth[index] ? strokeWidth[index] : undefined}
          />
        ))}
      </g>
    </Svg>
  )
}

StaticLogo.propTypes = {
  ...logoPropTypes,
  definition: PropTypes.object.isRequired,
}
