import {
  arrow,
  offset,
  FloatingArrow,
  flip,
  FloatingPortal,
  useFloating,
  useHover,
  useDismiss,
  useInteractions,
  shift,
  useClientPoint,
  useFocus,
  useTransitionStyles,
} from '@floating-ui/react'
import PropTypes from 'prop-types'
import React, { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react'
import CloseIcon from '../../icons/close'
import { colors, textColorByBackground as clrTextColorByBackground } from '../../styles/colors'
import { tokens, textColorByBackground } from '../../styles/tokens'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { getFocusableElements, getTabIndex, isElementFocusable } from '../../utility/TrapUtil'
import { PopoverBox, PopoverCloseButton } from './Popover.styles'

const NOOP = () => {}
const NATIVE_INTERACTIVE_TRIGGER_ELEMENTS = [
  'a',
  'button',
  'input',
  'select',
  'textarea',
]

const hasMeaningfulText = (node) => React.Children.toArray(node).some((child) => {
  if (typeof child === 'string') return child.trim().length > 0
  if (typeof child === 'number') return true
  if (React.isValidElement(child)) return hasMeaningfulText(child.props.children)
  return false
})

// Inspect rendered content so controls inside consumer components are included.
const hasFocusableContent = (root) => Array.from(root.querySelectorAll(
  'a[href],button,input,select,textarea,summary,[tabindex],[contenteditable="true"],audio[controls],video[controls]'
)).some((element) => {
  if (!isElementFocusable(element) || element.closest('[hidden],[inert],[aria-hidden="true"]')) return false
  for (let node = element; node && node !== root; node = node.parentElement) {
    const style = window.getComputedStyle(node)
    if (style.display === 'none' || style.visibility === 'hidden') return false
  }
  return true
})

const getTriggerFocusableElement = (reference) => {
  if (!reference) return null
  if (getTabIndex(reference) >= 0 && isElementFocusable(reference)) return reference
  return getFocusableElements(reference)[0] || null
}

const isVisibleFocusTarget = (element) => {
  if (element.closest('[hidden],[inert],[aria-hidden="true"]')) return false
  for (let node = element; node; node = node.parentElement) {
    const style = window.getComputedStyle(node)
    if (style.display === 'none' || ['hidden', 'collapse'].includes(style.visibility)) return false
  }
  return true
}

function Base(props) {
  const {
    analyticsCallBack: analyticsCallback,
    ariaLabel,
    ariaRole,
    backgroundColor,
    behavior,
    children,
    customCSS,
    // eslint-disable-next-line no-unused-vars
    delayHide,
    maxWidth,
    minWidth,
    openModal,
    position,
    hasCloseButton,
    showCaret,
    showOnFocus,
    triggerElement,
    onHoverPopover,
    onClose,
    scrollHide,
    // This variable is required for Jest snapshot tests
    // because Jest does not know how to handle portals.
    // There should be no need to utilize this property outside of tests.
    _isRunFromSnapshotTest,
    isDisabledTriggerElement,
    shouldStopPropagation,
    isShallowRender,
    ...rest
  } = props
  const Portal = _isRunFromSnapshotTest ? Fragment : FloatingPortal
  const arrowRef = useRef(null)
  const shadowArrowRef = useRef(null)
  const closeOnBlurTimeout = useRef(null)
  const popoverRef = useRef(null)
  const suppressFocusOpen = useRef(false)
  const instanceId = useId()
  const popupAccessibilityRef = useRef({ interactive: false, labelledBy: undefined })
  const [popupAccessibility, setPopupAccessibility] = useState(popupAccessibilityRef.current)
  const [isOpen, setIsOpen] = useState(openModal)
  const [renderedTriggerTag, setRenderedTriggerTag] = useState(null)
  const [hasInteracted, setHasInteracted] = useState(false)
  const popoverKey = useRef(1)
  const popoverId = `${rest.id || `popover-${instanceId}`}-content`
  const triggerId = triggerElement.props.id || `${rest.id || `popover-${instanceId}`}-trigger`
  const isInteractivePopup = hasCloseButton || popupAccessibility.interactive
  const popupRole = isInteractivePopup ? 'dialog' : 'tooltip'

  const handleStopPropagagtion = e => {
    if(shouldStopPropagation && e && typeof e?.stopPropagation !== 'undefined') {
      e.stopPropagation()
    }
  }

  const clearCloseOnBlurTimeout = () => {
    if (closeOnBlurTimeout.current) {
      window.clearTimeout(closeOnBlurTimeout.current)
      closeOnBlurTimeout.current = null
    }
  }

  const isFocusWithinPopover = () => {
    const activeElement = document.activeElement
    return Boolean(
      activeElement &&
      (
        popoverRef.current?.contains(activeElement) ||
        refs.domReference.current?.contains(activeElement)
      )
    )
  }

  const getPopoverFocusableElements = () => {
    return getFocusableElements(popoverRef.current)
  }

  const restoreTriggerFocus = () => {
    suppressFocusOpen.current = true
    getTriggerFocusableElement(refs.domReference.current)?.focus()
    suppressFocusOpen.current = false
  }

  const focusAfterPopover = () => {
    clearCloseOnBlurTimeout()
    // Portaled controls still belong to the modal containing their trigger.
    // Return to that modal's tab order instead of focusing an unlisted marker.
    const modal = refs.domReference.current?.closest('[role="dialog"][aria-modal="true"]')
    if (modal) {
      const focusable = getFocusableElements(modal)
      const trigger = getTriggerFocusableElement(refs.domReference.current)
      const next = focusable[(focusable.indexOf(trigger) + 1) % focusable.length]
      setIsOpen(false)
      onClose()
      if (next === trigger) restoreTriggerFocus()
      else next?.focus()
      clearCloseOnBlurTimeout()
      return true
    } else {
      const trigger = getTriggerFocusableElement(refs.domReference.current)
      const focusable = getFocusableElements(trigger?.ownerDocument.body)
        .filter(element => !popoverRef.current?.contains(element) && isVisibleFocusTarget(element))
      const next = focusable[focusable.indexOf(trigger) + 1]
      setIsOpen(false)
      onClose()
      if (next) next.focus()
      else restoreTriggerFocus()
      clearCloseOnBlurTimeout()
      return Boolean(next)
    }
  }

  const focusFirstPopoverElement = () => {
    const firstFocusable = getPopoverFocusableElements()[0]
    if (firstFocusable) {
      clearCloseOnBlurTimeout()
      firstFocusable.focus()
      return true
    }
    return false
  }

  const closeAfterFocusLeaves = () => {
    clearCloseOnBlurTimeout()
    closeOnBlurTimeout.current = window.setTimeout(() => {
      if (popoverRef.current && !isFocusWithinPopover()) {
        setIsOpen(false)
        onClose()
      }
      closeOnBlurTimeout.current = null
    }, 0)
  }

  const userToggleOpen = (e) => {
    handleStopPropagagtion(e)
    if(isShallowRender){
      popoverKey.current = popoverKey.current + 1
    }
    if (!onHoverPopover) {
      setIsOpen(!isOpen)
      analyticsCallback(e)
    }
  }
  const { refs, elements, floatingStyles, context } = useFloating({
    strategy: 'fixed',
    placement: position,
    transform: true,
    open: isOpen,
    onOpenChange: (open, event, reason) => {
      if (open && suppressFocusOpen.current) return
      if (!open && reason === 'hover' && isFocusWithinPopover()) return
      setIsOpen(open)
      if (!open) {
        if (reason === 'escape-key' && popoverRef.current?.contains(document.activeElement)) {
          restoreTriggerFocus()
        }
        onClose()
      }
    },
    middleware: [
      offset(14),
      flip({
        // mainAxis: false
      }),
      shift({
        padding: 5,
      }),
      arrow({
        element: arrowRef,
      }),
    ],
  })

  const { styles: transitionStyles } = useTransitionStyles(context, {
    duration: 200,
  })

  const { setFloating, domReference } = refs
  useEffect(() => {
    const trigger = Array.from(domReference.current?.querySelectorAll('[id]') || [])
      .find(element => element.id === triggerId)
    setRenderedTriggerTag(trigger?.tagName.toLowerCase() || null)
  }, [domReference, elements.domReference, triggerId, triggerElement.type])

  const setPopoverRef = useCallback((node) => {
    setFloating(node)
    popoverRef.current = node
  }, [setFloating])

  const { getReferenceProps, getFloatingProps } = useInteractions([
    useDismiss(context),
    useHover(context, { enabled: onHoverPopover, delay: { open: 0, close: 300 } }),
    useClientPoint(context, { enabled: behavior === 'float' }),
    useFocus(context, { enabled: showOnFocus }),
  ])

  useEffect(() => {
    const popup = elements.floating
    if (!isOpen || !popup) return undefined
    const updateAccessibility = () => {
      const interactive = hasCloseButton || hasFocusableContent(popup)
      const labelledBy = getTriggerFocusableElement(domReference.current)?.id || undefined
      const previous = popupAccessibilityRef.current
      if (previous.interactive === interactive && previous.labelledBy === labelledBy) return
      const next = { interactive, labelledBy }
      popupAccessibilityRef.current = next
      setPopupAccessibility(next)
    }
    updateAccessibility()
    const observer = new window.MutationObserver(updateAccessibility)
    observer.observe(popup, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['tabindex', 'disabled', 'hidden', 'inert', 'aria-hidden', 'href', 'contenteditable', 'style', 'class'],
    })
    return () => observer.disconnect()
  }, [isOpen, children, hasCloseButton, elements.floating, domReference, triggerId])

  useEffect(() => {
    setIsOpen(openModal)
    if (!openModal) {
      onClose()
    }
  }, [onClose, openModal])

  useEffect(() => {
    const closePopover = () => {
      setIsOpen(false)
    }
    addEventListener('resize', closePopover, true)
    if (scrollHide) {
      addEventListener('wheel', closePopover, true)
    }
    return () => {
      removeEventListener('resize', closePopover, true)
      if (scrollHide) {
        removeEventListener('wheel', closePopover, true)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => () => {
    if (closeOnBlurTimeout.current) {
      window.clearTimeout(closeOnBlurTimeout.current)
    }
  }, [])

  const handleInteraction = (event) => {
    handleStopPropagagtion(event)
    setHasInteracted(true)
    if (onHoverPopover && !isInteractivePopup) {
      setIsOpen(false)
      onClose()
    }
  }

  const handleCloseButtonClick = (event) => {
    event.stopPropagation()
    handleStopPropagagtion(event)
    setIsOpen(false)
    onClose()
    restoreTriggerFocus()
  }

  const handleMouseLeave = () => {
    if (!popoverRef.current || !hasInteracted || isFocusWithinPopover()) return

    // Listen for mouse movements outside popover
    const handleMouseMove = (e) => {
      if (!popoverRef.current.contains(e.target) && !isFocusWithinPopover()) {
        setIsOpen(false)
        onClose()
        setHasInteracted(false)
        document.removeEventListener('mousemove', handleMouseMove) // Cleanup
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
  }

  const handleKeyDown = (event) => {
    handleStopPropagagtion(event)
    const eventKey = getEventKey(event)
    const isTextEntryTarget = ['INPUT', 'TEXTAREA', 'SELECT'].includes(
      event.target?.tagName
    ) || event.target?.isContentEditable
    const shouldToggleWithKeyboard =
      !isTextEntryTarget && (
        eventKey === CANON_TO_EVENT_KEY.enter || eventKey === CANON_TO_EVENT_KEY.space
      )
    const nativeClickHandlesKey = !onHoverPopover && (
      event.currentTarget.tagName === 'BUTTON' ||
      (event.currentTarget.tagName === 'A' && eventKey === CANON_TO_EVENT_KEY.enter)
    )

    if (
      eventKey === CANON_TO_EVENT_KEY.tab &&
      !event.shiftKey &&
      isOpen
    ) {
      if (focusFirstPopoverElement()) {
        event.preventDefault()
      } else if (!event.defaultPrevented && !showOnFocus) {
        // Plain help follows native Tab order; a modal may already have wrapped it.
        setIsOpen(false)
        onClose()
      }
      triggerElement.props.onKeyDown?.(event)
      return
    }

    if (shouldToggleWithKeyboard && !nativeClickHandlesKey) {
      if (eventKey === CANON_TO_EVENT_KEY.space) {
        event.preventDefault()
      }
      setIsOpen(!isOpen)
      if (isOpen) onClose()
    }
    if (triggerElement.props.onKeyDown) {
      triggerElement.props.onKeyDown(event)
    }
  }

  const handleTriggerFocus = (event) => {
    triggerElement.props.onFocus?.(event)
    if (showOnFocus && !suppressFocusOpen.current) {
      setIsOpen(true)
    }
  }

  const handleTriggerBlur = (event) => {
    triggerElement.props.onBlur?.(event)
  }

  const handlePopoverFocus = () => {
    clearCloseOnBlurTimeout()
  }

  const handlePopoverBlur = () => {
    if (showOnFocus) {
      closeAfterFocusLeaves()
    }
  }

  const handlePopoverKeyDown = (event) => {
    handleStopPropagagtion(event)
    if (getEventKey(event) !== CANON_TO_EVENT_KEY.tab) return

    const popoverFocusableElements = getPopoverFocusableElements()
    if (popoverFocusableElements.length === 0) return

    const firstPopoverElement = popoverFocusableElements[0]
    const lastPopoverElement =
      popoverFocusableElements[popoverFocusableElements.length - 1]

    if (event.shiftKey && document.activeElement === firstPopoverElement) {
      event.preventDefault()
      setIsOpen(false)
      onClose()
      restoreTriggerFocus()
      return
    }

    if (!event.shiftKey && document.activeElement === lastPopoverElement) {
      if (focusAfterPopover()) event.preventDefault()
    }
  }

  const isNativeInteractiveTrigger =
    NATIVE_INTERACTIVE_TRIGGER_ELEMENTS.includes(renderedTriggerTag) || (
      typeof triggerElement.type === 'string' &&
      NATIVE_INTERACTIVE_TRIGGER_ELEMENTS.includes(triggerElement.type)
    )
  const hasTriggerAccessibleName =
    Boolean(
      triggerElement.props['aria-label'] ||
      triggerElement.props['aria-labelledby'] ||
      triggerElement.props.title ||
      triggerElement.props.label ||
      hasMeaningfulText(triggerElement.props.children)
    )
  const triggerAriaLabel = hasTriggerAccessibleName
    ? triggerElement.props['aria-label']
    : ariaLabel
  const triggerRole = triggerElement.props.role ??
    (isNativeInteractiveTrigger ? undefined : ariaRole ?? (
      typeof triggerElement.type !== 'string' && !renderedTriggerTag ? undefined : 'button'
    ))
  const triggerTabIndex = triggerElement.props.tabIndex ??
    (isNativeInteractiveTrigger ? undefined : 0)

  const triggerWithKeyDown = React.cloneElement(triggerElement, {
    id: triggerId,
    onKeyDown: handleKeyDown,
    onFocus: handleTriggerFocus,
    onBlur: handleTriggerBlur,
    ...(triggerTabIndex !== undefined && { tabIndex: triggerTabIndex }),
    ...(triggerAriaLabel && { ['aria-label']: triggerAriaLabel }),
    'aria-describedby': [triggerElement.props['aria-describedby'], isOpen && !isInteractivePopup ? popoverId : undefined].filter(Boolean).join(' ') || undefined,
    'aria-controls': [triggerElement.props['aria-controls'], isOpen && isInteractivePopup ? popoverId : undefined].filter(Boolean).join(' ') || undefined,
    'aria-haspopup': isInteractivePopup ? 'dialog' : triggerElement.props['aria-haspopup'],
    ...((triggerRole === 'button' || triggerRole === 'link' || ['button', 'a'].includes(renderedTriggerTag) || ['button', 'a'].includes(triggerElement.type)) && isInteractivePopup && { 'aria-expanded': isOpen }),
    ...(triggerRole && { role: triggerRole }),
  })

  const wrapperProps = {
    ref: refs.setReference,
    ...getReferenceProps({ onClick: userToggleOpen }),
    role: ariaRole ? ariaRole : '',
    ...rest,
    ...(isDisabledTriggerElement && { tabIndex: 0, role: 'link' }),
  }

  useEffect(() => {
  if (isShallowRender && isOpen && context?.update) {
    requestAnimationFrame(() => {
      context.update()
    })
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [isOpen, context])

  const getContent = () => (<div
    data-sui
    id={popoverId}
    key={popoverKey.current}
    ref={setPopoverRef}
    style={{
      ...floatingStyles,
      ...transitionStyles,
      zIndex: 100000,
    }}
    {...getFloatingProps({
      onMouseLeave: handleMouseLeave,
      onFocus: handlePopoverFocus,
      onBlur: handlePopoverBlur,
      onClick: handleInteraction,
      onCopy: handleInteraction,
      onKeyDown: handlePopoverKeyDown,
    })}
    role={popupRole}
    aria-labelledby={isInteractivePopup ? popupAccessibility.labelledBy : undefined}
    aria-label={isInteractivePopup && !popupAccessibility.labelledBy ? ariaLabel : undefined}
  >
    {
      showCaret && (
        <>
          <FloatingArrow
            ref={shadowArrowRef}
            context={context}
            stroke={tokens.color_t_black_100}
            strokeWidth={1.5}
            style={{ zIndex: -1, filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.4))',
               ...(['left', 'right', 'bottom'].includes(context.placement.split('-')[0])
                ? { [context.placement.split('-')[0]]: 'calc(100% - 2.25px)' }
                : {}),
            }}
          />
          <FloatingArrow
            ref={arrowRef}
            context={context}
            stroke="transparent"
            strokeWidth={1.5}
            style={{ fill: tokens[backgroundColor] || colors[backgroundColor] || tokens.color_white,
              zIndex: 1,
              ...(['left', 'right', 'bottom'].includes(context.placement.split('-')[0])
                ? { [context.placement.split('-')[0]]: 'calc(100% - 2px)' }
                : {}),
            }}
          />
        </>
      )
    }
    <PopoverBox
      backgroundColor={tokens[backgroundColor] || colors[backgroundColor]}
      hasCloseButton={hasCloseButton}
      maxWidth={maxWidth}
      minWidth={minWidth}
      textColor={textColorByBackground[backgroundColor] || clrTextColorByBackground[backgroundColor]}
      customCSS={customCSS}
    >
      {hasCloseButton && (
        <PopoverCloseButton
          aria-label="Close popover"
          onClick={handleCloseButtonClick}
        >
          <CloseIcon
            aria-hidden="true"
            color="color_gray_600"
            size={12}
          />
        </PopoverCloseButton>
      )}
      {children}
    </PopoverBox>
  </div>)

  return (
    <>
      {
        (
          <div
            {...wrapperProps}
            data-sui
          >
            {triggerWithKeyDown}
          </div>
        )
      }
      {
        isOpen && (
          <Portal>
            {getContent()}
           </Portal>
        )
      }
    </>
  )
}

export function Popover({
  analyticsCallBack = NOOP,
  ariaLabel = 'popover',
  ariaRole,
  backgroundColor = 'color_white',
  customCSS = null,
  maxWidth = 100,
  minWidth = 0,
  onClose = NOOP,
  behavior = 'solid',
  hasCloseButton = false,
  onHoverPopover = false,
  openModal = false,
  position = 'bottom',
  showCaret = true,
  showOnFocus = false,
  scrollHide = true,
  _isRunFromSnapshotTest = false,
  isDisabledTriggerElement = false,
  shouldStopPropagation = false,
  isShallowRender = false,
  ...props
}) {
  return <Base
    key={`${onHoverPopover ? 'h' : 'nh'
      }${behavior === 'float' ? 'float' : 'solid'
      }${showOnFocus ? 'f' : 'nf'
      }`}
    analyticsCallBack={analyticsCallBack}
    ariaLabel={ariaLabel}
    ariaRole={ariaRole}
    backgroundColor={backgroundColor}
    behavior={behavior}
    hasCloseButton={hasCloseButton}
    customCSS={customCSS}
    maxWidth={maxWidth}
    minWidth={minWidth}
    onClose={onClose}
    onHoverPopover={onHoverPopover}
    openModal={openModal}
    position={position}
    showCaret={showCaret}
    showOnFocus={showOnFocus}
    scrollHide={scrollHide}
    _isRunFromSnapshotTest={_isRunFromSnapshotTest}
    isDisabledTriggerElement={isDisabledTriggerElement}
    shouldStopPropagation={shouldStopPropagation}
    isShallowRender={isShallowRender}
    {...props}
    data-sui
  />
}

Popover.propTypes = {
  analyticsCallBack: PropTypes.func,
  ariaLabel: PropTypes.string,
  ariaRole: PropTypes.string,
  backgroundColor: PropTypes.string,
  behavior: PropTypes.oneOf(['float', 'solid']),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]).isRequired,
  customCSS: PropTypes.string,
  hasCloseButton: PropTypes.bool,
  maxWidth: PropTypes.number,
  minWidth: PropTypes.number,
  onClose: PropTypes.func,
  onHoverPopover: PropTypes.bool,
  openModal: PropTypes.bool,
  position: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  showCaret: PropTypes.bool,
  showOnFocus: PropTypes.bool,
  triggerElement: PropTypes.node.isRequired,
  useButton: PropTypes.bool,
  scrollHide: PropTypes.bool,
  _isRunFromSnapshotTest: PropTypes.bool,
  isDisabledTriggerElement: PropTypes.bool,
  shouldStopPropagation: PropTypes.bool,
  isShallowRender: PropTypes.bool,
}
