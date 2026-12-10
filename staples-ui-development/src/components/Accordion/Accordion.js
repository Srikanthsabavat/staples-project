
import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect, useCallback, useId } from 'react'
import { stopProp, getInitialBreakpoint, getEventKey, CANON_TO_EVENT_KEY } from '../../utility/helpers'
import { AccordionContext } from '../../utility/useCustomContext'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { Container } from './Accordion.styles'
import { Item, Header, Body } from './sub-components'

export const Accordion = ({
  id,
  children = '',
  activeKey = '',
  lock = false,
  maxHeight = undefined,
  variant = 'white',
  maxWidth = '85%',
  loadingText = '',
  customCSS = null,
  onOpen = () => { },
  onClose = () => { },
  onClickCallBack = () => { },
  mode = 'multiple',
  renderWhenClosed = true,
}) => {
  const ariaIdPrefix = useId()
  const containerId = id || `accordion-${ariaIdPrefix.replace(/:/g, '')}`

  // Keep track of which panels are open (by their eventKey)
  const [openAccordions, setOpenAccordions] = useState(
    activeKey != '' ? [activeKey] : []
  )
  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )
  const contentRef = useRef(null)

  // Manage tabIndex of interactive children when collapsed
  const setInteractiveEleTabIndex = useCallback(() => {
    const refChildren = contentRef.current?.children
    if (refChildren) {
      Array.from(refChildren).forEach(child => {
        const disableList = ['a', 'input', 'select', 'textarea', 'button']
        if (
          child.nodeName &&
          disableList.includes(child.nodeName.toLowerCase())
        ) {
          if (openAccordions.length > 0) {
            child.removeAttribute('tabIndex')
          } else {
            child.setAttribute('tabIndex', '-1')
          }
        }
      })
    }
  }, [openAccordions])

  useEffect(() => {
    setInteractiveEleTabIndex()
  }, [setInteractiveEleTabIndex])

  // If parent controls activeKey, sync into our array
  useEffect(() => {
    if (activeKey != '') {
      setOpenAccordions([activeKey])
      onOpen(activeKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey])

  // Handle arrow/space keys on headers
  const handleKeyDown = (event, key, showNotificationError) => {
    const eventKey = getEventKey(event)
    const isSpaceOpeningClosedPanel =
      eventKey === CANON_TO_EVENT_KEY.space && !openAccordions.includes(key)
    const isEnterKey = eventKey === CANON_TO_EVENT_KEY.enter

    if (isSpaceOpeningClosedPanel || isEnterKey) {
      onClick(event, key, showNotificationError)
    }
    if (eventKey === CANON_TO_EVENT_KEY.space) {
      event.preventDefault()
    }
  }

  // Toggle logic based on mode prop
  const onClick = (event, key, isError) => {
    stopProp(event)

    let nextKeys

    if (mode === 'all') {
      // open/close all in lock-step
      const allEventKeys = React.Children.map(children, c => c.props.eventKey)
      const allOpen = allEventKeys.every(k => openAccordions.includes(k))
      nextKeys = allOpen ? [] : allEventKeys
    } else if (mode === 'multiple') {
      // any panels independently
      if (openAccordions.includes(key)) {
        nextKeys = openAccordions.filter(k => k !== key)
      } else {
        nextKeys = [...openAccordions, key]
      }
    } else {
      // 'single' (default) — one at a time
      nextKeys = openAccordions[0] === key ? [] : [key]
    }

    // error callback if needed
    if (isError) {
      onClickCallBack(nextKeys.includes(key), key.toString())
    }

    if (!lock) {
      setOpenAccordions(nextKeys)
      setInteractiveEleTabIndex()
      // fire open/close
      if (nextKeys.includes(key)) onOpen(key)
      else onClose(key)
    }
  }

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  return (
    <AccordionContext.Provider
      value={{
        ariaIdPrefix,
        mode,
        variant,
        openAccordions,
        onClick,
        contentRef,
        handleKeyDown,
        lock,
        maxHeight,
        maxWidth,
        loadingText,
        currentBreakpoint,
        renderWhenClosed,
      }}
    >
      <Container
        data-sui
        id={containerId}
        customCSS={customCSS}
        aria-label="accordion"
        data-testid="accordion-container"
      >
        {children}
        <Breakpoint onBreakpointChange={breakpointCallback} />
      </Container>
    </AccordionContext.Provider>
  )
}

// Attach sub-components
Accordion.Item = Item
Accordion.Header = Header
Accordion.Body = Body

// Prop-types
Accordion.propTypes = {
  id: PropTypes.string,
  variant: PropTypes.oneOf(['gray', 'white']),
  activeKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  lock: PropTypes.bool,
  maxHeight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  maxWidth: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  loadingText: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  customCSS: PropTypes.string,
  onOpen: PropTypes.func,
  onClose: PropTypes.func,
  onClickCallBack: PropTypes.func,
  mode: PropTypes.oneOf(['single', 'multiple', 'all']),
  renderWhenClosed: PropTypes.bool,
}
