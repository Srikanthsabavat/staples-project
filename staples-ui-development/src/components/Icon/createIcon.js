import React from 'react'
import { StaticIcon, iconPropTypes } from './StaticIcon'

export function createIcon(definition, displayName = 'StaticIcon') {
  function GeneratedIcon(props) {
    return (
      <StaticIcon
        {...props}
        definition={definition}
      />
    )
  }

  GeneratedIcon.displayName = displayName
  GeneratedIcon.isSuiIcon = true
  GeneratedIcon.propTypes = iconPropTypes
  return GeneratedIcon
}
