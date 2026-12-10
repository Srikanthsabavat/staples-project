import PropTypes from 'prop-types'
import React, {
  useState,
  useEffect,
  useImperativeHandle,
  forwardRef,
  useRef,
} from 'react'
import { getInitialBreakpoint } from '../../utility/helpers'
import { TabsContext } from '../../utility/useCustomContext'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import {
  TabContent,
  Tab,
  TabContainer,
  TabContentContainer,
} from './sub-components'

import { Container } from './Tabs.styles'

export const Tabs = forwardRef(({
  children = '',
  disabled = false,
  id = '',
  onClick = () => { },
  tabHeight = 48,
  tabWidth = 220,
  customCSS = null,
  variant = 'horizontal',
  tabsContainerHeight = 300,
  leftAlign = false,
  size = 'lg',
  rendersAllTabsInfo = false,
  forceTabCarousel = false,
  isXSTabReset = false,
  defaultTab,
}, ref) => {
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [isCarousel, setIsCarousel] = useState(false)
  const [tabsLength, setTabsLength] = useState(0)
  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )
  const tabsRef = useRef()
  const tabRegistrationMap = useRef({})

  // These are exposed to user from their custom ref
  useImperativeHandle(ref, () => ({
    changeTab: (tab) => {
      changeTab(tab)
    },
    setActiveTab: (tab) => {
      const wrapper = tabsRef.current
      if (!wrapper) return
      const tabsElements = wrapper.querySelectorAll('[role="tab"]')
      tabsElements[tab]?.focus()
      setActiveTab(tab)
    },
  }))

  // sets active tab onClick and invokes onClick callback
  const changeTab = (currentTab) => {
    setActiveTab(currentTab)
    onClick(currentTab)
  }

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  const getTabs = () => {
    return tabRegistrationMap.current
  }

  const registerTab = (key, tab) => {
    tabRegistrationMap.current[key] = tab
  }

  useEffect(() => {
    const tabsLength = Object.keys(getTabs()).length
    setTabsLength(tabsLength)
  }, [])

  const getNextActiveTab = (keyPressed, tabIndex) => {
    let nextActiveTab = -1

    if (
      (variant === 'horizontal' && keyPressed === 'ArrowLeft') ||
      (variant === 'vertical' && keyPressed === 'ArrowUp')
    ) {
      const isDisabled =
        tabRegistrationMap.current[activeTab - 1]?.disabled || false
      nextActiveTab = isDisabled ? activeTab - 2 : activeTab - 1
    } else if (
      (variant === 'horizontal' && keyPressed === 'ArrowRight') ||
      (variant === 'vertical' && keyPressed === 'ArrowDown')
    ) {
      const isDisabled =
        tabRegistrationMap.current[activeTab + 1]?.disabled || false
      nextActiveTab = isDisabled ? activeTab + 2 : activeTab + 1
      if (nextActiveTab > Object.keys(tabRegistrationMap.current).length - 1) {
        nextActiveTab = -1
      }
    }
    if (keyPressed === 'Enter') {
      changeTab(tabIndex)
    }

    return nextActiveTab
  }

  const keyDownHandler = (e, tabIndex) => {
    const nextActiveTab = getNextActiveTab(e.key, tabIndex)
    if (nextActiveTab < 0) {
      return
    }

    changeTab(nextActiveTab)
  }

  useEffect(() => {
    if (tabsRef.current) {
      setIsCarousel(
        tabsRef.current.children[0].scrollWidth > tabsRef.current.clientWidth
      )
    }
  }, [children])

  return (
    <TabsContext.Provider
      value={{
        activeTab,
        changeTab,
        keyDownHandler,
        isCarousel,
        currentBreakpoint,
        tabHeight,
        tabWidth,
        tabsContainerHeight,
        variant,
        disabled,
        leftAlign,
        registerTab,
        getTabs,
        tabsLength,
        size,
        rendersAllTabsInfo,
        forceTabCarousel,
        isXSTabReset,
      }}
    >
      <Container
        data-sui
        id={id}
        customCSS={customCSS}
        ref={tabsRef}
        variant={variant}
        disabled={disabled}
        leftAlign={leftAlign}
      >
        {children}
        <Breakpoint onBreakpointChange={breakpointCallback} />
      </Container>
    </TabsContext.Provider>
  )
})

Tabs.Tab = Tab
Tabs.TabContent = TabContent
Tabs.TabContentContainer = TabContentContainer
Tabs.TabContainer = TabContainer

Tabs.propTypes = {
  disabled: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  id: PropTypes.string,
  defaultTab: PropTypes.number.isRequired,
  onClick: PropTypes.func,
  tabHeight: PropTypes.number,
  tabWidth: PropTypes.number,
  customCSS: PropTypes.string,
  variant: PropTypes.oneOf(['vertical', 'horizontal']),
  tabsContainerHeight: PropTypes.number,
  leftAlign: PropTypes.bool,
  size: PropTypes.PropTypes.oneOf(['lg', 'sm']),
  rendersAllTabsInfo: PropTypes.bool,
  forceTabCarousel: PropTypes.bool,
  isXSTabReset: PropTypes.bool,
}
