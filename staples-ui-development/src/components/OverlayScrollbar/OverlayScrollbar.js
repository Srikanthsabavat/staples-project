import PropTypes from 'prop-types'
import React from 'react'
import {
  ScrollbarHotspot,
  ScrollbarRail,
  ScrollbarThumb,
} from './OverlayScrollbar.styles'

export function OverlayScrollbar({
  visible = false,
  railRef,
  padding = 40,
  paddingLeft,
  paddingRight,
  offsetY = 6,
  height = 8,
  hotspotHeight = 28,
  thumbWidth = 0,
  thumbLeft = 0,
  onMouseEnter = () => {},
  onMouseLeave = () => {},
  onMouseMove = () => {},
  onRailPointerDown = () => {},
  onRailMouseDown = () => {},
  onThumbPointerDown = () => {},
  onThumbMouseDown = () => {},
  variant = 'dark',
  animateThumb = true,
  thumbTransitionMs = 180,
}) {
  return (
    <>
      <ScrollbarHotspot
        data-sui
        padL={paddingLeft ?? padding}
        padR={paddingRight ?? padding}
        offsetY={offsetY}
        hotspotH={hotspotHeight}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onMouseMove={onMouseMove}
        onPointerDown={onRailPointerDown}
        onMouseDown={onRailMouseDown}
        aria-hidden="true"
      />
      <ScrollbarRail
        data-sui
        ref={railRef}
        visible={visible}
        padL={paddingLeft ?? padding}
        padR={paddingRight ?? padding}
        offsetY={offsetY}
        height={height}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onMouseMove={onMouseMove}
        onPointerDown={onRailPointerDown}
        onMouseDown={onRailMouseDown}
        role="presentation"
        variant={variant}
      >
        <ScrollbarThumb
          role="presentation"
          onPointerDown={onThumbPointerDown}
          onMouseDown={onThumbMouseDown}
          style={{
            width: `${Math.max(0, thumbWidth || 0)}px`,
            transform: `translateX(${Math.max(0, thumbLeft || 0)}px)`,
          }}
          variant={variant}
          animate={!!animateThumb}
          dur={thumbTransitionMs}
        />
      </ScrollbarRail>
    </>
  )
}

OverlayScrollbar.propTypes = {
  visible: PropTypes.bool,
  railRef: PropTypes.object.isRequired,
  padding: PropTypes.number,
  paddingLeft: PropTypes.number,
  paddingRight: PropTypes.number,
  offsetY: PropTypes.number,
  height: PropTypes.number,
  hotspotHeight: PropTypes.number,
  thumbWidth: PropTypes.number,
  thumbLeft: PropTypes.number,
  onMouseEnter: PropTypes.func,
  onMouseLeave: PropTypes.func,
  onMouseMove: PropTypes.func,
  onRailPointerDown: PropTypes.func,
  onRailMouseDown: PropTypes.func,
  onThumbPointerDown: PropTypes.func,
  onThumbMouseDown: PropTypes.func,
  variant: PropTypes.oneOf(['dark', 'light']),
  // NEW:
  animateThumb: PropTypes.bool,
  thumbTransitionMs: PropTypes.number,
}
