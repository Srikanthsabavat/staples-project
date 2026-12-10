import React from 'react'
import { StaticLogo, logoPropTypes } from './StaticLogo'

export function createLogo(definition, displayName = 'StaticLogo') {
  function GeneratedLogo(props) {
    return (
      <StaticLogo
        {...props}
        definition={definition}
      />
    )
  }

  GeneratedLogo.displayName = displayName
  GeneratedLogo.propTypes = logoPropTypes
  return GeneratedLogo
}
