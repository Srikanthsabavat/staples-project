import PropTypes from 'prop-types'
import React from 'react'
import { Icon } from './Icon'
import {
  HighlightContainer,
  TopLabel,
  BottomLabel,
  Content,
  IconWrapper,
} from './Icon.styles'

/** Component **/

export function ProductHighlight({
  icon = null,
  /**
   * @deprecated Set the color on the rendered `icon` instead.
   */
  color = 'color_icon_primary',
  textColor = 'color_text_primary',
  /**
   * @deprecated Use the `icon` prop with a rendered direct icon instead.
   */
  name,
  /**
   * @deprecated Set the size on the rendered `icon` instead.
   */
  size = 52,
  highlight = ['', ''],
  customCSS = null,
  variant = 'vertical',
  fontSize = 'md',
}) {
  const iconSize = icon?.props.size ?? size

  return (
    <HighlightContainer
      data-sui
      customCSS={customCSS}
      variant={variant}
    >
      <IconWrapper size={iconSize}>
        {icon || <Icon
          name={name}
          color={color}
          size={size}
        />}
      </IconWrapper>
      <Content variant={variant}>
        {highlight[0] && (
          <TopLabel
            color={textColor}
            variant={variant}
          >
            {highlight[0]}
          </TopLabel>
        )}
        {highlight[1] && (
          <BottomLabel
            color={textColor}
            fontSize={fontSize}
          >{highlight[1]}</BottomLabel>
        )}
      </Content>
    </HighlightContainer>
  )
}

/** Props **/
ProductHighlight.propTypes = {
  icon: PropTypes.element,
  /** @deprecated Set the color on `icon` instead. */
  color: PropTypes.string,
  textColor: PropTypes.string,
  /** @deprecated Use `icon` with a rendered direct icon instead. */
  name: PropTypes.string,
  /** @deprecated Set the size on `icon` instead. */
  size: PropTypes.number,
  highlight: PropTypes.arrayOf(PropTypes.string),
  customCSS: PropTypes.string,
  variant: PropTypes.oneOf(['vertical', 'horizontal']),
  fontSize: PropTypes.oneOf(['sm', 'md']),
}
