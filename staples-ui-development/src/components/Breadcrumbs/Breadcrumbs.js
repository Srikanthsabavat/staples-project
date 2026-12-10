import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { getInitialBreakpoint } from '../../utility/helpers'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { BreadcrumbsContainer } from './Breadcrumbs.styles'
import { BreadcrumbsList } from './sub-components/BreadcrumbsList'

/** Component **/
export function Breadcrumbs({
  routes = [],
  moreText = '',
  backBtnText = '',
  backBtnURL = '',
  backBtnOnClick = null,
  onClick = () => { },
  customCSS = null,
  id = null,
  isLastEleClickable = false,
  moreTextURL = '',
  height = 18,
  ...rest
}) {
  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  return (
    <BreadcrumbsContainer
      aria-label="Breadcrumb"
      id={id}
      customCSS={customCSS}
      style={height ? { minHeight: `${height}px` } : {}}
      {...rest}
      data-sui
    >
      <BreadcrumbsList
        routes={routes}
        onClick={onClick}
        breakpoint={currentBreakpoint}
        backBtnText={backBtnText}
        backBtnURL={backBtnURL}
        backBtnOnClick={backBtnOnClick}
        isLastEleClickable={isLastEleClickable}
        moreText={moreText}
        moreTextURL={moreTextURL}
      />
      <Breakpoint onBreakpointChange={breakpointCallback} />
    </BreadcrumbsContainer>
  )
}

Breadcrumbs.propTypes = {
  routes: PropTypes.arrayOf(PropTypes.object),
  onClick: PropTypes.func,
  id: PropTypes.string,
  moreText: PropTypes.string,
  backBtnText: PropTypes.string,
  backBtnURL: PropTypes.string,
  backBtnOnClick: PropTypes.func,
  customCSS: PropTypes.string,
  isLastEleClickable: PropTypes.bool,
  moreTextURL: PropTypes.string,
  height: PropTypes.number,
}