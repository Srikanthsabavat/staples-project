import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { getInitialBreakpoint } from '../../utility/helpers'
import { VisualFilterContext } from '../../utility/useCustomContext'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { OffsetCarousel } from '../OffsetCarousel/OffsetCarousel'
import { Container } from './VisualFilter.styles'
import { Item } from './VisualItem'

export function VisualFilter({
  children = null,
  carouselProps = {},
  touch = false,
  bleed = false,
  border = false,
  background = false,
  orientation = 'vertical',
  retainAspectRatio = true,
  iconColor = 'red',
  iconName = 'account',
  iconDualTone = true,
  ...rest
}) {
  let customCSS = carouselProps?.customCSS

  customCSS = `;[role='list'] > div > div {
    margin-bottom: 6px!important;
  };${customCSS}`

  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )
  
  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  return (
    <VisualFilterContext.Provider value={{ children, carouselProps, touch, bleed, border, background, orientation, retainAspectRatio, iconColor, iconName, iconDualTone, ...rest }}>
      <Container
        data-sui
        breakpoint={currentBreakpoint}
      >
        <OffsetCarousel
          {...carouselProps}
          customCSS={customCSS}
          focusable={false}
        >
          {children}
        </OffsetCarousel>
      </Container>
      <Breakpoint onBreakpointChange={breakpointCallback} />
    </VisualFilterContext.Provider>
  )
}

VisualFilter.Item = Item

VisualFilter.propTypes = {
  children: PropTypes.node,
  touch: PropTypes.bool,
  bleed: PropTypes.bool,
  orientation: PropTypes.oneOf(['horizontal', 'vertical']),
  background: PropTypes.bool,
  border: PropTypes.bool,
  carouselProps: PropTypes.object,
  retainAspectRatio: PropTypes.bool,
  iconColor: PropTypes.oneOf(['red', 'blue', 'green', 'orange', 'black', 'pink']),
  iconName: PropTypes.string,
  iconDualTone: PropTypes.bool,
}
