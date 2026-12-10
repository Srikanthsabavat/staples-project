import PropTypes from 'prop-types'
import React from 'react'
import { BadgeModal, BadgeText } from './Droplet.styles'
import { RenderDroplet } from './RenderDroplet'

/** Component **/

export function Droplet({
  color = 'black',
  number = null,
  size = 32,
  ariaLabel = '',
  id = '',
  customCSS = null,
  ...props
}) {
  const badgeToShow = parseInt(number, 10)
  const accessibleName = typeof ariaLabel === 'string' ? ariaLabel.trim() : ''

  return (
    <React.Fragment>
      {badgeToShow ? (
        <BadgeModal
          {...(accessibleName ? { role: 'img', 'aria-label': accessibleName } : {})}
          data-sui
          customCSS={customCSS}
          id={id}
        >
          <RenderDroplet
            color={color}
            size={size}
            id={id}
            customCSS={customCSS}
            ariaLabel={ariaLabel}
            badge={!!badgeToShow}
            {...props}
          />
          <BadgeText
            size={size}
            color={color}
            {...props}
          >
            {badgeToShow}
          </BadgeText>
        </BadgeModal>
      ) : (
        <RenderDroplet
          color={color}
          size={size}
          id={id}
          customCSS={customCSS}
          ariaLabel={ariaLabel}
          {...props}
          data-sui
        />
      )}
    </React.Fragment>
  )
}

Droplet.propTypes = {
  color: PropTypes.string,
  number: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  size: PropTypes.number,
  ariaLabel: PropTypes.string,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
