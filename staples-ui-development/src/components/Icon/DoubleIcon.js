import PropTypes from 'prop-types'
import React from 'react'
import AddedPrinterIcon from '../../icons/added-printer'
import AddedPrinterWhiteIcon from '../../icons/added-printer-white'
import AddedToListColorIcon from '../../icons/added-to-list-color'
import ArsIcon from '../../icons/ars'
import ArsGrayIcon from '../../icons/ars-gray'
import DeliveryTruckIcon from '../../icons/delivery-truck'
import DeliveryVehicleIcon from '../../icons/delivery-vehicle'
import PositiveCheckIcon from '../../icons/positive-check'
import SavedPrinterIcon from '../../icons/saved-printer'
import SavedPrinterWhiteIcon from '../../icons/saved-printer-white'
import { Double } from './DoubleIcon.styles'

/**
 * @deprecated Use an individual module from staples-ui/dist/icons. For runtime
 * selection, consumers must use their own explicit map of direct modules.
 */

export function DoubleIcon({
  size = null,
  color = null,
  children = null,
  name = null,
  backgroundColor = null,
  customCSS = null,
  id = null,
  title = null,
  ...rest
} = {}) {
  const NamedIcon = name ? namedDoubleIcons[name] : null
  const accessibilityProps = title ? {
    role: 'img',
    'aria-label': title,
  } : {}

  if (NamedIcon) {
    return <NamedIcon
      size={size}
      color={color}
      backgroundColor={backgroundColor}
      customCSS={customCSS}
      id={id}
      title={title}
      {...rest}
    />
  }

  return (
    <Double
      customCSS={customCSS}
      id={id}
      size={size || children?.[0]?.props.size}
      {...accessibilityProps}
      {...rest}
      data-sui
    >
      {children}
    </Double>
  )
}

const namedDoubleIcons = {
  'delivery-truck': DeliveryTruckIcon,
  'delivery-vehicle': DeliveryVehicleIcon,
  'saved-printer': SavedPrinterIcon,
  'saved-printer-white': SavedPrinterWhiteIcon,
  'added-printer': AddedPrinterIcon,
  'added-printer-white': AddedPrinterWhiteIcon,
  ars: ArsIcon,
  'ars-gray': ArsGrayIcon,
  'added-to-list-color': AddedToListColorIcon,
  'positive-check': PositiveCheckIcon,
}

/** Props **/

DoubleIcon.propTypes = {
  name: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  id: PropTypes.string,
  children: PropTypes.arrayOf(PropTypes.node),
  customCSS: PropTypes.string,
  backgroundColor: PropTypes.string,
  title: PropTypes.string,
}
