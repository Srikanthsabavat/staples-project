/* eslint-disable react-hooks/exhaustive-deps */
import PropTypes from 'prop-types'
import React, {
  useState,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react'
import { useHeaderOffset } from '../../utility/CustomHooks'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { Overlay, Sheet } from './BottomSheet.styles'
import { BottomSheetContext } from './BottomSheetContext'

const FOCUSABLE_SELECTORS = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

const BottomSheet = forwardRef(
  (
    { peekHeight, maxHeight, onOpen, onClose: onCloseProp, ariaLabel, children },
    ref
  ) => {
    const overlayRef = useRef(null)
    const sheetRef = useRef(null)
    const prevFocus = useRef(null)

    const [isRendered, setIsRendered] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [isExpanded, setIsExpanded] = useState(false)
    const [currentHeight, setCurrentHeight] = useState(0)
    const topOffset = useHeaderOffset({ id: 'sparqHeaderContainer', margin: 24 })
    const [windowHeight, setWindowHeight] = useState(
      typeof window !== 'undefined' ? window.innerHeight : 0
    )

    const heightRef = useRef(currentHeight)
    const startHeightRef = useRef(0)
    const startYRef = useRef(0)
    const startExpandedRef = useRef(false)
    const isDraggingRef = useRef(false)

    useEffect(() => {
      heightRef.current = currentHeight
    }, [currentHeight])

    useEffect(() => {
      const handleResize = () => setWindowHeight(window.innerHeight)
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }, [])

    const expandedHeight = maxHeight ?? windowHeight - topOffset
    const DRAG_THRESHOLD = expandedHeight * 0.15

    useEffect(() => {
      if (sheetRef.current) {
        sheetRef.current.style.touchAction = 'none'
      }
    }, [isRendered])

    useImperativeHandle(ref, () => ({
      open: () => {
        if (!isRendered) {
          setIsRendered(true)
          onOpen?.()
          setTimeout(() => {
            setCurrentHeight(peekHeight)
            setIsOpen(true)
            setIsExpanded(false)
          }, 10)
        }
      },
      close: () => {
        if (isRendered) {
          setCurrentHeight(0)
          setIsOpen(false)
          setIsExpanded(false)
          onCloseProp?.()
          setTimeout(() => setIsRendered(false), 300)
        }
      },
    }))

    useEffect(() => {
      if (isOpen) {
        prevFocus.current = document.activeElement
        setTimeout(() => {
          sheetRef.current?.querySelector(FOCUSABLE_SELECTORS)?.focus()
        }, 20)
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)
      } else {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handleKeyDown)
        prevFocus.current?.focus()
      }
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handleKeyDown)
      }
    }, [isOpen])

    const handleKeyDown = (e) => {
      if (getEventKey(e) === CANON_TO_EVENT_KEY.esc) {
        e.stopPropagation()
        ref.current.close()
      }
      if (getEventKey(e) === CANON_TO_EVENT_KEY.tab) enforceFocusTrap(e)
    }

    const enforceFocusTrap = (e) => {
      const nodes = sheetRef.current?.querySelectorAll(FOCUSABLE_SELECTORS) || []
      const focusables = Array.from(nodes).filter((el) => el.offsetParent !== null)
      if (!focusables.length) {
        e.preventDefault()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    const onOverlayClick = (e) => {
      if (e.target === overlayRef.current) ref.current.close()
    }

    const getEventY = e => {
      if (e.type === 'touchstart' || e.type === 'touchmove') {
        return e.touches[0]?.clientY ?? e.changedTouches[0]?.clientY
      } else {
        return e.clientY
      }
    }

    const onDragStart = (e) => {
      isDraggingRef.current = false
      e.preventDefault()
      startYRef.current = getEventY(e)
      startHeightRef.current = heightRef.current
      startExpandedRef.current = isExpanded
      sheetRef.current.style.transition = 'none'
      document.addEventListener('pointermove', onDragging)
      document.addEventListener('pointerup', onDragEnd)
    }

    const onDragging = (e) => {
      isDraggingRef.current = true
      const dy = startYRef.current - getEventY(e)
      let newHeight = startHeightRef.current + dy
      newHeight = Math.max(0, Math.min(newHeight, expandedHeight))
      sheetRef.current.style.height = `${newHeight}px`
      heightRef.current = newHeight
    }

    const onDragEnd = () => {
      sheetRef.current.style.transition = 'height 0.25s ease'
      const finalHeight = heightRef.current
      const delta = finalHeight - startHeightRef.current
      const wasExpanded = startExpandedRef.current
      let targetHeight

      if (!wasExpanded && delta < -DRAG_THRESHOLD) {
        ref.current.close()
        cleanupDrag()
        return
      }

      if (!wasExpanded) {
        targetHeight = delta > DRAG_THRESHOLD ? expandedHeight : peekHeight
      } else {
        if (delta < -DRAG_THRESHOLD && finalHeight < peekHeight) {
          ref.current.close()
          cleanupDrag()
          return
        }
        targetHeight = delta < -DRAG_THRESHOLD ? peekHeight : expandedHeight
      }

      sheetRef.current.style.height = `${targetHeight}px`
      heightRef.current = targetHeight
      setCurrentHeight(targetHeight)
      setIsExpanded(targetHeight === expandedHeight)

      cleanupDrag()
    }

    const cleanupDrag = () => {
      document.removeEventListener('pointermove', onDragging)
      document.removeEventListener('pointerup', onDragEnd)
      setTimeout(() => {
        isDraggingRef.current = false
      }, 0)
    }

    const onHeaderClick = () => {
      if (isDraggingRef.current) return
      const nextHeight = isExpanded ? peekHeight : expandedHeight
      setCurrentHeight(nextHeight)
      setIsExpanded(!isExpanded)
    }

    if (!isRendered) return null

    return (
      <Overlay
        data-sui
        ref={overlayRef}
        onMouseDown={onOverlayClick}
        isVisible={isOpen}
        role="presentation"
        data-testid="bottomsheet-backdrop"
      >
        <Sheet
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          style={{ height: currentHeight }}
          isExpanded={isExpanded}
          tabIndex="-1"
        >
          <BottomSheetContext.Provider
            value={{ close: () => ref.current.close(), onDragStart, onHeaderClick, isExpanded }}
          >
            {children}
          </BottomSheetContext.Provider>
        </Sheet>
      </Overlay>
    )
  }
)

BottomSheet.propTypes = {
  ariaLabel: PropTypes.string.isRequired,
  peekHeight: PropTypes.number.isRequired,
  maxHeight: PropTypes.number,
  onOpen: PropTypes.func,
  onClose: PropTypes.func,
  children: PropTypes.node.isRequired,
}

export default BottomSheet
