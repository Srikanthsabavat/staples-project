import PropTypes from 'prop-types'
import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from 'styled-components'
import NoImageIcon from '../../icons/no-image'
import { oversizeIcons } from '../../styles/logoRegistry'
import { exists } from '../../utility/helpers'
import { Svg } from './Icon.styles'

/**
 * @deprecated Use an individual module from staples-ui/dist/icons/logos. For runtime
 * selection, consumers must use their own explicit map of direct modules.
 */

export function Logo({
  name,
  height = null,
  width = null,
  color = 'color_icon_primary',
  disabled = false,
  ...rest
}) {
  const logoData = exists(oversizeIcons[name]) ? oversizeIcons[name] : null
  const theme = useContext(ThemeContext)?.name

  if (logoData) {
    const newHeight = height
      ? height
      : width * (logoData.viewHeight / logoData.viewWidth)
    const newWidth = width
      ? width
      : height * (logoData.viewWidth / logoData.viewHeight)
    const pathColors = logoData.pathColorsByTheme?.[theme] || logoData.pathColorsByTheme?.default || logoData.pathColors || null
    const strokeColors = exists(oversizeIcons[name].strokeColors) ? oversizeIcons[name].strokeColors : null
    const strokeWidth = exists(oversizeIcons[name].strokeWidth) ? oversizeIcons[name].strokeWidth : null

    return (<Svg
      viewBox={`0 0 ${logoData.viewWidth} ${logoData.viewHeight}`}
      block="true"
      focusable={false}
      aria-hidden
      style={exists(oversizeIcons[name].style) ? oversizeIcons[name].style : null}
      color={color}
      height={newHeight}
      width={newWidth}
      disabled={disabled}
      {...rest}
      data-sui
    >
        <g fillRule="evenodd">
          {oversizeIcons[name].paths.map((path, index) => (
            <path
              key={index}
              d={path}
              fill={pathColors !== null ? pathColors[index] : 'inherit'}
              stroke={strokeColors && strokeColors[index] ? strokeColors[index] : undefined}
              strokeWidth={strokeWidth && strokeWidth[index] ? strokeWidth[index] : undefined}
            />
          ))}
        </g>
      </Svg>)
  } else {
    return(
      <NoImageIcon
        data-sui
        color="color_gray_200"
        size={height ? height : width}
      />
    )
  }
}

/* Props */

Logo.propTypes = {
  name: PropTypes.string.isRequired,
  height: PropTypes.number,
  width: PropTypes.number,
  color: PropTypes.string,
  disabled: PropTypes.bool,
}
