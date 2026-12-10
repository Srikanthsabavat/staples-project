import PropTypes from 'prop-types'
import React from 'react'
import { Popover } from '../Popover/Popover'

export function Tooltip({
  ariaLabel = 'tooltip',
  ariaRole = undefined,
  backgroundColor = 'color_white',
  behavior = 'solid',
  maxWidth = 100,
  openModal = false,
  position = 'bottom',
  customCSS = null,
  delayHide = 200,
  showOnFocus = true,
  onHoverPopover = true,
  _isRunFromSnapshotTest = false,
  isDisabledTriggerElement = false,
  ...props
}) {
  return <Popover
    {...props}
    data-sui
    onHoverPopover={onHoverPopover}
    ariaLabel={ariaLabel}
    ariaRole={ariaRole}
    backgroundColor={backgroundColor}
    behavior={behavior}
    customCSS={customCSS}
    maxWidth={maxWidth}
    openModal={openModal}
    position={position}
    delayHide={delayHide}
    _isRunFromSnapshotTest={_isRunFromSnapshotTest}
    isDisabledTriggerElement={isDisabledTriggerElement}
    showOnFocus={showOnFocus}
  />
}

Tooltip.propTypes = {
  ariaLabel: PropTypes.string,
  ariaRole: PropTypes.string,
  backgroundColor: PropTypes.string,
  behavior: PropTypes.oneOf(['float', 'solid']),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]).isRequired,
  id: PropTypes.string.isRequired,
  customCSS: PropTypes.string,
  maxWidth: PropTypes.number,
  openModal: PropTypes.bool,
  position: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  triggerElement: PropTypes.node.isRequired,
  delayHide: PropTypes.number,
  showOnFocus: PropTypes.bool,
  onHoverPopover: PropTypes.bool,
  _isRunFromSnapshotTest: PropTypes.bool,
  isDisabledTriggerElement: PropTypes.bool,
}
