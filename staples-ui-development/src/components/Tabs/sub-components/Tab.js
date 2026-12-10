import PropTypes from 'prop-types'
import React, { useEffect } from 'react'
import {
  useCustomContext,
  TabsContext,
} from '../../../utility/useCustomContext'

import { StyledTab, StyledTabBorder, StyledTabItem } from '../Tabs.styles'

export const Tab = ({
  children = null,
  disabled = false,
  index,
  title = '',
  ...props
}) => {
  const {
    activeTab,
    changeTab,
    keyDownHandler,
    currentBreakpoint,
    variant,
    tabWidth,
    registerTab,
    tabsLength,
    size,
  } = useCustomContext(TabsContext)

  const handleOnClickTab = () => {
    if (!disabled) changeTab(index)
  }

  const handleKeyDown = (e, tabIndex) => {
    keyDownHandler(e, tabIndex)
  }

  useEffect(() => {
    registerTab(index, {
      disabled,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <StyledTabItem
      data-sui
      role="presentation"
      variant={variant}
      activeTab={activeTab}
      index={index}
      tabWidth={tabWidth}
      breakpoint={currentBreakpoint}
      onClick={handleOnClickTab}
      size={size}
    >
      <StyledTab
        role="tab"
        breakpoint={currentBreakpoint}
        activeTab={activeTab}
        aria-label={`${title}, tab ${index + 1} of ${tabsLength}`}
        aria-selected={activeTab === index}
        onKeyDown={(e) => handleKeyDown(e, index)}
        tabWidth={tabWidth}
        aria-disabled={disabled}
        variant={variant}
        tabIndex={disabled ? '-1' : '0'}
        size={size}
        index={index}
        disabled={disabled}
        {...props}
      >
        <div>{children}</div>
      </StyledTab>
      <StyledTabBorder
        activeTab={activeTab}
        index={index}
        variant={variant}
      />
    </StyledTabItem>
  )
}

Tab.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  index: PropTypes.number.isRequired,
  disabled: PropTypes.bool,
  title: PropTypes.string,
}
