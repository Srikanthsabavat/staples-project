import PropTypes from 'prop-types'
import React from 'react'
import DropletIcon from '../../icons/droplet'
import DropletBorderIcon from '../../icons/droplet-border'
import DropletDashedIcon from '../../icons/droplet-dashed'
import { iconColors } from './inkColor'
import { TricolorDroplet } from './TricolorDroplet'

export const RenderDroplet = ({ color = 'black', size = 32, ...props }) => {
  const dropletColor = iconColors[color]
  const DropletAsset = color === 'white'
    ? DropletBorderIcon
    : dropletDashedColorList.includes(color)
      ? DropletDashedIcon
      : DropletIcon
  if (dropletColor === tricolor)
    return <TricolorDroplet
      color={color}
      size={size}
      {...props}
    />
  return <DropletAsset
    data-sui
    size={size}
    color={dropletColor}
  />
}
  
RenderDroplet.propTypes = {
  color: PropTypes.string,
  size: PropTypes.number,
}

/** Constants **/

const tricolor = 'tricolor'
const dropletDashedColorList = ['chrome optimizer', 'clear', 'not applicable', 'photo ink', 'photo value pack', 'other', 'n/a']
