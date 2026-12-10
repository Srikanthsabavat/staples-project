import PropTypes from 'prop-types'
import React from 'react'
import CaretLeftIcon from '../../icons/caret-left'
import CaretRightIcon from '../../icons/caret-right'
import CaretThinLeftIcon from '../../icons/caret-thin-left'
import CaretThinRightIcon from '../../icons/caret-thin-right'
import { ArrowContainer, ArrowIconDark, ArrowIconLight } from './Carousel.styles'

export function Arrow({
  dir = 'left',
  size = 'lg',
  onClick = () => { },
  active = false,
  customCSS = null,
  id = null,
  onKeyPress = () => { },
  position = 'out',
  variant = 'dark',
  ariaHidden = false,
  isArrowDisabled = false,
  isSrFocused = false,
  tabIndex = 0,
  onKeyDown = undefined,
  ['aria-label']: ariaLabel,
}) {
  const ArrowIcon = size === 'lg'
    ? dir === 'left' ? CaretThinLeftIcon : CaretThinRightIcon
    : dir === 'left' ? CaretLeftIcon : CaretRightIcon
  const iconSize = 16

  const handleClickEvent = (e) => {
    if (!isArrowDisabled) {
      onClick(e)
    }
  }

  const handleKeypressEvent = (e) => {
    if (!isArrowDisabled) {
      onKeyPress(e)
    }
  }
  const isLight = variant === 'light'
  return (
    <>
      {active && (
        <ArrowContainer
          data-sui
          dir={dir}
          onClick={handleClickEvent}
          id={id}
          customCSS={customCSS}
          role="button"
          onKeyPress={handleKeypressEvent}
          onKeyDown={onKeyDown}
          position={position}
          tabIndex={tabIndex}
          aria-disabled={isArrowDisabled}
          aria-label={ariaLabel}
          aria-hidden={ariaHidden}
          data-sr-focus={isSrFocused ? 'true' : undefined}
        >
          {isLight ? (
            <ArrowIconLight
              size={size}
              disabled={isArrowDisabled}
            >
              <ArrowIcon
                size={iconSize}
                color="color_black"
              />
            </ArrowIconLight>
          ) : (
            <ArrowIconDark
              size={size}
              disabled={isArrowDisabled}
            >
              <ArrowIcon
                size={iconSize}
                color="color_white"
              />
            </ArrowIconDark>
          )}
        </ArrowContainer>
      )}
    </>
  )
}


Arrow.propTypes = {
  dir: PropTypes.oneOf(['left', 'right']),
  size: PropTypes.oneOf(['sm', 'lg']),
  onClick: PropTypes.func,
  active: PropTypes.bool,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  onKeyPress: PropTypes.func,
  position: PropTypes.oneOf(['out', 'half', 'in']),
  variant: PropTypes.oneOf(['dark', 'light']),
  ariaHidden: PropTypes.bool,
  isArrowDisabled: PropTypes.bool,
  isSrFocused: PropTypes.bool,
  tabIndex: PropTypes.number,
}
