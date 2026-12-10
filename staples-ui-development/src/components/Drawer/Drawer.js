import PropTypes from 'prop-types'
import React, {
  useState,
  createContext,
  useContext,
  useEffect,
  useCallback,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react'
import BackIcon from '../../icons/back'
import CloseIcon from '../../icons/close'
import { useScrollbarLock } from '../../utility/CustomHooks'
import {
  checkWindow,
  getEventKey,
  CANON_TO_EVENT_KEY,
  triggerEvent,
} from '../../utility/helpers'
import { focusOnFirstElement, trapFocus } from '../../utility/TrapUtil'
import {
  Container,
  Backdrop,
  Body,
  Title,
  StickyHeader,
  Footer,
  Close,
} from './Drawer.styles'

const DrawerContext = createContext()
const NOOP = () => {}

export const Drawer = forwardRef(({
  children = null,
  size = 'sm',
  onClose = NOOP,
  onOpen = NOOP,
  id = 'drawer-0',
  side = 'right',
  focusOnClose = null,
  scrollEndCallback = NOOP,
  preventClose = false,
  className = null,
  backCallback = null,
  backText = null,
  preventCloseCallback = NOOP,
  customCSS = '',
  scrollBackToTop = false,
  arialabel = '',
  showError = null,
  errorOnClose = NOOP,
  centerTitle = false,
}, ref) => {
  const ANIMATION_TIME = 600
  const [isSecondary, setIsSecondary] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState(null)
  const [loadHTML, setLoadHTML] = useState(false)
  const drawerRef = useRef()
  const closeTimeout = useRef()
  const lastFocused = useRef(null)
  useScrollbarLock(id, isOpen)

  const focusDrawerContent = useCallback(() => {
    const focusRoot =
      drawerRef.current?.querySelector('[role="dialog"]') || drawerRef.current
    if (focusRoot) {
      focusOnFirstElement(focusRoot)
    }
  }, [])

  // These are exposed to user from their custom ref
  useImperativeHandle(ref, () => ({
    focus: () => {
      focusDrawerContent()
    },
    open: (options = {}) => {
      const { isSecondary } = options
      setIsSecondary(isSecondary)
      if (isSecondary) {
        lastFocused.current = document.activeElement
      }
      openDrawer()
    },
    close: (e) => {
      closeDrawer(e)
    },
    forceClose: (e) => {
      forceCloseDrawer(e)
    },
  }))

  const closeDrawer = useCallback(
    // eslint-disable-next-line consistent-return
    (e) => {
      e?.persist?.()
      if (closeTimeout.current) {
        clearTimeout(closeTimeout.current)
      }
      if (!preventClose) {
        // Show error window on accordion
        if (e !== 'close' && errorOnClose) {
          if (showError || showError === false) {
            errorOnClose()
            return 1
          }
        }

        // change state
        setIsOpen(false)
        // set focus
        if (focusOnClose && focusOnClose.current) {
          focusOnClose.current.focus()
        } else if (isSecondary) {
          lastFocused.current?.focus()
        } else if (checkWindow() && document.activeElement) {
          document.activeElement.focus()
        }

        closeTimeout.current = window.setTimeout(() => {
          onClose?.(e)
          setLoadHTML(false)
          closeTimeout.current = undefined
        }, ANIMATION_TIME)
    
      } else if (preventCloseCallback) {
        preventCloseCallback()
        if (drawerRef && drawerRef.current) {
          focusDrawerContent()
        }
      }
    },
    // Preserve the established close focus timing; focusDrawerContent is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      setIsOpen,
      onClose,
      focusOnClose,
      preventClose,
      preventCloseCallback,
      showError,
      errorOnClose,
      isSecondary,
    ]
  )

  const forceCloseDrawer = useCallback(
    (e) => {
      if (closeTimeout.current) {
        clearTimeout(closeTimeout.current)
      }
        if (e !== 'close' && errorOnClose) {
          if (showError || showError === false) {
            errorOnClose()
            return 1
          }
        }
        setIsOpen(false)
        if (focusOnClose && focusOnClose.current) {
          focusOnClose.current.focus()
        } else if (isSecondary) {
          lastFocused.current?.focus()
        } else if (checkWindow() && document.activeElement) {
          document.activeElement.focus()
        }
        closeTimeout.current = window.setTimeout(() => {
          setLoadHTML(false)
          closeTimeout.current = undefined
        }, ANIMATION_TIME)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      setIsOpen,
      onClose,
      focusOnClose,
      preventClose,
      preventCloseCallback,
      showError,
      errorOnClose,
      isSecondary,
    ]
  )

  useEffect(() => { // add a fallback to focus after render.
    if (isOpen && loadHTML && drawerRef.current) {
      requestAnimationFrame(() => {
        focusDrawerContent()
      })
    }
  }, [isOpen, loadHTML, focusDrawerContent])

  useEffect(() => {
    const handleCloseAll = (e) => {
      if (!isOpen) return
      closeDrawer(e)
    }

    window.addEventListener('drawer-close-all', handleCloseAll)
    return () => {
      window.removeEventListener('drawer-close-all', handleCloseAll)
    }
  }, [isOpen, closeDrawer])

  const closeAll = useCallback(() => {
    window.dispatchEvent(new CustomEvent('drawer-close-all'))
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleKeyDown = (e) => {
    trapFocus(e, drawerRef.current)
    if (getEventKey(e) === CANON_TO_EVENT_KEY.esc) {
      if (document.querySelector('[aria-expanded="true"]')) {
        return
      }
      closeDrawer(e)
    }
  }

  const openDrawer = useCallback(() => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current)
      closeTimeout.current = undefined
    }
    // status changes once drawer is triggered for first time
    if (!status) setStatus(true)
    // change state
    setIsOpen(true)
    // callback
    onOpen()
    setLoadHTML(true)
    if (drawerRef && drawerRef.current) {
      focusDrawerContent()
    }
    // cleanup
    return () => {
      //
    }
  // Preserve the established open focus timing; focusDrawerContent is stable.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, setStatus, setIsOpen, onOpen])

  useEffect(() => {
    if (isOpen) {
      triggerEvent('drawer', { isOpen: true, id })
      if (drawerRef && drawerRef.current) {
        focusDrawerContent()
      }
    } else {
      triggerEvent('drawer', { isOpen: false, id })
    }
    return () => {
      //
    }
  // Preserve the established drawer event/focus timing; focusDrawerContent is stable.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isOpen])

  useEffect(() => {
    const referenceToRef = drawerRef.current
    if (referenceToRef) {
      referenceToRef.addEventListener('keydown', handleKeyDown, false)
    }
    return () => {
      if (referenceToRef) {
        referenceToRef.removeEventListener('keydown', handleKeyDown, false)
      }
    }
  }, [handleKeyDown])

  return (
    <>
      <DrawerContext.Provider
        value={{
          ANIMATION_TIME,
          isSecondary,
          isOpen,
          openDrawer,
          closeDrawer,
          closeAll,
          size,
          status,
          id,
          side,
          scrollEndCallback,
          drawerRef,
          className,
          backCallback,
          backText,
          loadHTML,
          customCSS,
          arialabel,
          scrollBackToTop,
          centerTitle,
        }}
      >
        {Array.isArray(children) ? children[0] : null}
        {loadHTML ? (
          <div
            data-sui
            ref={drawerRef}
            style={{ position: 'absolute' }}
            className="drawer-wrapper"
          >
            {Array.isArray(children) ? children[1] : children}
          </div>
        ) : null}
      </DrawerContext.Provider>
      <Backdrop
        data-sui
        isOpen={isOpen}
        onClick={closeAll}
        isSecondary={isSecondary}
      />
    </>
  )
})

/** Props **/

Drawer.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  onClose: PropTypes.func,
  onOpen: PropTypes.func,
  id: PropTypes.string,
  side: PropTypes.oneOf(['left', 'right', 'bottom']),
  focusOnClose: PropTypes.object,
  scrollEndCallback: PropTypes.func,
  preventClose: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  className: PropTypes.string,
  customCSS: PropTypes.string,
  backText: PropTypes.string,
  backCallback: PropTypes.func,
  preventCloseCallback: PropTypes.func,
  arialabel: PropTypes.string,
  scrollBackToTop: PropTypes.bool,
  showError: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  errorOnClose: PropTypes.func,
  centerTitle: PropTypes.bool,
}

/** Subcomponents **/

export const DrawerTrigger = ({ children = null }) => {
  const { isOpen, openDrawer } = useContext(DrawerContext)
  const clickDrawer = () => {
    if (!isOpen) {
      openDrawer()
    }
  }
  const keydownDrawer = (e) => {
    if (
      (!isOpen && getEventKey(e) === CANON_TO_EVENT_KEY.enter) ||
      getEventKey(e) === CANON_TO_EVENT_KEY.space
    ) {
      openDrawer()
    }
  }

  return (
    <>
      {React.cloneElement(children, {
        onClickHandler: clickDrawer,
        onClick: clickDrawer,
        onKeyDown: keydownDrawer,
      })}
    </>
  )
}

export const DrawerBody = ({ children = null, customCSS = null }) => {
  const { scrollEndCallback, scrollBackToTop, id } = useContext(DrawerContext)
  const bodyRef = useRef()
  useEffect(() => {
    const body = bodyRef.current
    const scrollHandler = (e) => {
      const { scrollHeight, offsetHeight, scrollTop } = e.target
      if (scrollHeight === offsetHeight + scrollTop) {
        scrollEndCallback()
      }
    }
    body.addEventListener('scroll', scrollHandler, true)
    return () => {
      body.removeEventListener('scroll', scrollHandler)
    }
  }, [scrollEndCallback, bodyRef])

  useEffect(() => {
    if (
      scrollBackToTop &&
      bodyRef.current &&
      bodyRef.current.clientHeight < bodyRef.current.scrollHeight
    ) {
      bodyRef.current.scrollTop = 0
    }
  }, [scrollBackToTop, bodyRef])

  return (
    <Body
      data-sui
      customCSS={customCSS}
      ref={bodyRef}
      id={`${id}-body`}
    >
      {children}
    </Body>
  )
}

export const DrawerTitle = ({ children = null, customCSS = null, headerBg }) => {
  const { centerTitle, id, side } = useContext(DrawerContext)
  return (
    <Title
      data-sui
      side={side}
      centerTitle={centerTitle}
      headerBg={headerBg}
      customCSS={customCSS}
      id={`${id}-title`}
    >
      {children}
    </Title>
  )
}

// eslint-disable-next-line react/prop-types
export const DrawerStickyHeader = ({ children = null, customCSS = null }) => {
  const { backCallback, backText, id } = useContext(DrawerContext)
  const backButtonPress = (e) => {
    if (
      e.type === 'click' ||
      (e.type === 'keyup' && getEventKey(e) === CANON_TO_EVENT_KEY.enter)
    ) {
      backCallback(e)
    }
  }
  return (
    <StickyHeader
      data-sui
      customCSS={customCSS}
      id={`${id}-stickyHeader`}
    >
      {backCallback !== null && backText !== null ? (
        <div
          role="button"
          tabIndex="0"
          aria-label={backText}
          onKeyUp={backButtonPress}
          onClick={backButtonPress}
          id={`${id}-stickyHeaderButton`}
        >
          <BackIcon
            size={16}
            color="black"
            id={`${id}-stickyHeaderIcon`}
          />
          <span id={`${id}-stickyHeaderSpan`}>&nbsp;{backText}</span>
        </div>
      ) : (
        ''
      )}
      {children}
    </StickyHeader>
  )
}

export const DrawerFooter = ({ children = null, customCSS = null }) => {
  const { id } = useContext(DrawerContext)
  return (
    <Footer
      data-sui
      role="region"
      aria-labelledby="action buttons"
      customCSS={customCSS}
      id={`${id}-footer`}
    >
      {children}
    </Footer>
  )
}

export const DrawerClose = ({ customCSS = null }) => {
  const { closeDrawer, arialabel, centerTitle, id, closeAll, isSecondary } = useContext(DrawerContext)

  const closeFunc = (e) => {
    if (isSecondary) {
      closeAll()
    }
    closeDrawer(e)
  }

  return (
    <Close
      data-sui
      onClick={closeFunc}
      tabIndex="0"
      id={`${id}-closeBtn`}
      centerTitle={centerTitle}
      aria-label={`${arialabel}, dialog, close`}
      customCSS={customCSS}
    >
      <CloseIcon
        id={`${id}-icon`}
        size={16}
        color={'black'}
      />
    </Close>
  )
}

export const DrawerContent = ({ children = null, customCSS = null, ...props }) => {
  const context = useContext(DrawerContext)
  return (
    <>
      {context.loadHTML ? (
        <Container
          aria-hidden={!context.isOpen}
          role="dialog"
          aria-modal="true"
          aria-label={context.arialabel || undefined}
          id={`${context.id}-content`}
          customCSS={customCSS}
          className={context.className}
          {...props}
          {...context}
          data-sui
        >
          {children}
        </Container>
      ) : null}
    </>
  )
}
/** Compound Components **/

Drawer.Trigger = DrawerTrigger
Drawer.Body = DrawerBody
Drawer.StickyHeader = DrawerStickyHeader
Drawer.Footer = DrawerFooter
Drawer.Title = DrawerTitle
Drawer.Content = DrawerContent
Drawer.Close = DrawerClose

/** Props **/

DrawerContent.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  customCSS: PropTypes.string,
}

DrawerTrigger.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

DrawerBody.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  customCSS: PropTypes.string,
}

DrawerStickyHeader.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  customCSS: PropTypes.string,
}

DrawerTitle.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  customCSS: PropTypes.string,
  headerBg: PropTypes.string,
}

DrawerClose.propTypes = {
  customCSS: PropTypes.string,
}

DrawerFooter.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  customCSS: PropTypes.string,
}
