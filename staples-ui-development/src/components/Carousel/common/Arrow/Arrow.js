import PropTypes from 'prop-types'
import React from 'react'
import CaretDownIcon from '../../../../icons/caret-down'
import CaretLeftIcon from '../../../../icons/caret-left'
import CaretRightIcon from '../../../../icons/caret-right'
import CaretUpIcon from '../../../../icons/caret-up'
import MiniCaretDownIcon from '../../../../icons/mini-caret-down'
import MiniCaretLeftIcon from '../../../../icons/mini-caret-left'
import MiniCaretRightIcon from '../../../../icons/mini-caret-right'
import MiniCaretUpIcon from '../../../../icons/mini-caret-up'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../../../utility/helpers'
import { CarouselControl } from './Arrow.styles'

export const Arrow = ({
  id = null,
  customCSS = null,
  direction = 'left',
  top = '50%',
  bottom = '',
  right = '',
  left = '',
  onClick = null,
  size = 'lg',
  showControls = true,
  tabIndex = 0,
}) => {
  const iconComponent = () => {
    switch (direction) {
      case 'top':
        return size === SM_CONTROLS ? MiniCaretUpIcon : CaretUpIcon
      case 'bottom':
        return size === SM_CONTROLS ? MiniCaretDownIcon : CaretDownIcon
      case 'right':
        return size === SM_CONTROLS ? MiniCaretRightIcon : CaretRightIcon
      default:
        return size === SM_CONTROLS ? MiniCaretLeftIcon : CaretLeftIcon
    }
  }
  const ArrowIcon = iconComponent()


  const keyDownHandler = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      onClick()
    }
  }
  
  return (
    showControls && (
      <CarouselControl
        data-sui
        direction={direction}
        onClick={() => onClick()}
        size={size}
        top={top}
        id={id}
        customCSS={customCSS}
        bottom={bottom}
        right={right}
        left={left}
        role="button"
        tabIndex={(tabIndex || tabIndex == 0) ? tabIndex : -1}
        onKeyDown={keyDownHandler}
        aria-label={direction == 'left' ? 'Previous button' : 'Next button'}
      >
        <ArrowIcon
          size={size === SM_CONTROLS ? 24 : 16}
          color="medium_gray"
        />
      </CarouselControl>
    )
  )
}
/** Constant **/
const SM_CONTROLS = 'sm'

Arrow.propTypes = {
  direction: PropTypes.oneOf(['left', 'right', 'top', 'bottom']),
  top: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  bottom: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  left: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  right: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onClick: PropTypes.func,
  size: PropTypes.oneOf(['sm', 'md', 'lg']), //added new size md
  showControls: PropTypes.bool,
  tabIndex: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  id: PropTypes.string,
  customCSS: PropTypes.string,
}
