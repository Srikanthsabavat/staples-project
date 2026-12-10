import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

export default function useOverlayScrollbar({
  enabled,
  pageWidth,
  contentWidth,
  numPages,
  page,
  setPage,
  lazyForwardFetch,
  // optional stride (e.g., your `distance` from OffsetCarousel)
  stride,
  breakpoint,

  /**
   * Drag behavior for the VIEWPORT (content) area only.
   *  - 'touch-only' (default): only touch can drag the viewport
   *  - 'all': mouse + touch can drag the viewport
   *  - 'none': viewport cannot be dragged (scrollbar still can)
   */
  dragMode = 'touch-only',

  /**
   * Elements that should BYPASS drag entirely (inputs, editable text, complex popups).
   * Buttons/links stay clickable/tappable.
   */
  interactiveSelector = [
    'textarea',
    'select',
    'input:not([type="button"]):not([type="submit"]):not([type="reset"])',
    '[contenteditable="true"]',
    // ARIA text-ish widgets and complex popups
    '[role="textbox"]', '[role="searchbox"]',
    '[role="combobox"]', '[role="listbox"]',
    '[role="menu"]', '[role="menubar"]',
    // open popups
    '[aria-haspopup]', '[aria-expanded="true"]',
    // project-specific hooks
    '[data-combobox]', '[data-dropdown]', '[data-menu]', '[data-no-drag]',
  ].join(','),
}) {
  const START_EPS = 1
  const SNAP_NEAR_END_PX = 50

  const isXs = useMemo(() => breakpoint === 'xs', [breakpoint])
  const forceShowBar = isXs

  // tap/click & arm thresholds
  const CLICK_SLOP_MOUSE = 3
  const CLICK_SLOP_TOUCH = 6
  const ARM_SLOP_MOUSE = 1
  const ARM_SLOP_TOUCH = 3

  const [movePx, setMovePx] = useState(0)
  const [barVisible, setBarVisible] = useState(forceShowBar)
  const [isScrubbing, setIsScrubbing] = useState(false)

  const movePxRef = useRef(0)
  const pageRef = useRef(page)
  useEffect(() => { movePxRef.current = movePx }, [movePx])
  useEffect(() => { pageRef.current = page }, [page])

  const contentWRef = useRef(contentWidth)
  const pageWRef = useRef(pageWidth)
  useEffect(() => { contentWRef.current = contentWidth }, [contentWidth])
  useEffect(() => { pageWRef.current = pageWidth }, [pageWidth])

  const [, setViewportEl] = useState(null)
  const viewportRef = useCallback((el) => setViewportEl(el), [])

  const viewportDragRef = useRef({ active:false, armed:false, lastX:0, lastY:0, pointerType:'mouse' })
  const railDragRef = useRef({ active:false, startX:0, startLeft:0, railW:0 })

  const downTargetRef = useRef(null)
  const downXYRef = useRef({ x:0, y:0 })
  const draggedBeyondClickRef = useRef(false)

  // restore offset-carousel behavior: remember if we started essentially at 0
  const startedAtZeroRef = useRef(false)

  // suppression guard (short-lived target/area/time)
  const suppressGuardRef = useRef({ active:false, x:0, y:0, until:0, tid:null })

  const lastPointerTargetRef = useRef(null)
  const lastPointerIdRef = useRef(null)

  // remember last modifier/button state for synthetic click
  const lastModsRef = useRef({ altKey:false, ctrlKey:false, metaKey:false, shiftKey:false, button:0 })

  const clamp = (v, mn, mx) => Math.min(mx, Math.max(mn, v))
  const endNow = () => -Math.max(0, contentWRef.current - pageWRef.current)
  const closestInteractive = (el) => el?.closest?.(interactiveSelector) ?? null

  const pageStride = useMemo(
    () => (typeof stride === 'number' && stride > 0) ? stride : (pageWidth || 1),
    [stride, pageWidth]
  )
  // Keep as a plain helper so it always reads the current render's paging values.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const nearestPageIndex = (currentMovePx) => {
    const f = (-currentMovePx) / pageStride
    return clamp(Math.round(f), 0, Math.max(0, numPages - 1))
  }

  // bar visibility
  const hideTimerRef = useRef(null)
  const insideRef = useRef(false)
  const HIDE_AFTER_EXIT_MS = 1000

  const showBarNow = () => {
    if (!enabled || forceShowBar) return
    insideRef.current = true
    setBarVisible(true)
    clearTimeout(hideTimerRef.current)
  }
  const hideBarNow = () => {
    if (!enabled || forceShowBar) return
    insideRef.current = false
    clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => { if (!insideRef.current) setBarVisible(false) }, HIDE_AFTER_EXIT_MS)
  }

  useEffect(() => {
    if (enabled && forceShowBar) {
      clearTimeout(hideTimerRef.current)
      insideRef.current = true
      setBarVisible(true)
    }
  }, [forceShowBar, enabled])

  // cleanup
  useEffect(() => {
    return () => {
      clearTimeout(hideTimerRef.current)
      window.removeEventListener('pointermove', onRailDragMove, { capture: true })
      window.removeEventListener('pointerup', onRailDragUp, { capture: true })
      window.removeEventListener('mousemove', onMouseRailDragMove, true)
      window.removeEventListener('mouseup', onMouseRailDragUp, true)
      document.removeEventListener('selectstart', preventSelect, true)
      if (suppressGuardRef.current.tid) clearTimeout(suppressGuardRef.current.tid)
      window.removeEventListener('click', clickSuppressor, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // selection helpers
  const preventSelect = (e) => e.preventDefault()
  const enableNoSelect = () => document.addEventListener('selectstart', preventSelect, true)
  const disableNoSelect = () => document.removeEventListener('selectstart', preventSelect, true)

  // ---- movement helpers
  const setMovePxSync = useCallback((next) => { movePxRef.current = next; setMovePx(next) }, [])
  const updateScroll = useCallback((next) => {
    const min = endNow()
    const clamped = clamp(next, min, 0)
    if (clamped === movePxRef.current) return
    movePxRef.current = clamped
    setMovePx(clamped)
    const nearest = nearestPageIndex(clamped)
    if (nearest !== pageRef.current) {
      if (nearest > pageRef.current) lazyForwardFetch?.(nearest)
      setPage(nearest)
    }
    showBarNow()
  // Keep scrollbar movement helpers on their existing dependency contract.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nearestPageIndex, setPage, lazyForwardFetch])

  const applyMoveDX = (dx) => { if (dx) updateScroll(movePxRef.current + dx) }

  const afterNextLayout = (fn) => {
    let r1 = 0, r2 = 0
    r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(fn) })
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2) }
  }
  const isNearEndNow = useCallback(() => {
    const end = endNow()
    return Math.abs(movePxRef.current - end) <= SNAP_NEAR_END_PX
  }, [])
  const snapToEndNow = useCallback(() => {
    afterNextLayout(() => {
      const end1 = endNow()
      setMovePxSync(end1)
      const n1 = nearestPageIndex(end1)
      if (n1 !== pageRef.current) {
        if (n1 > pageRef.current) lazyForwardFetch?.(n1)
        setPage(n1)
      }
      afterNextLayout(() => {
        const end2 = endNow()
        if (Math.abs(end2 - end1) > 0.5) {
          setMovePxSync(end2)
          const n2 = nearestPageIndex(end2)
          if (n2 !== pageRef.current) {
            if (n2 > pageRef.current) lazyForwardFetch?.(n2)
            setPage(n2)
          }
        }
      })
    })
  // Preserve the existing snap-to-end timing; nearestPageIndex is recalculated from current render values.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nearestPageIndex, setMovePxSync, setPage, lazyForwardFetch])

  const maybeSnapToEnd = useCallback(() => {
    if (startedAtZeroRef.current && isNearEndNow()) {
      snapToEndNow()
    }
    startedAtZeroRef.current = false
  }, [isNearEndNow, snapToEndNow])

  const isViewportDragAllowed = (pointerType) => {
    if (!enabled) return false
    if (dragMode === 'none') return false
    if (dragMode === 'touch-only') return pointerType === 'touch'
    return true
  }

  // Arm only AFTER threshold; capture then to keep native clicks intact otherwise
  const armDrag = (e) => {
    if (viewportDragRef.current.armed) return
    viewportDragRef.current.armed = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    lastPointerTargetRef.current = e.currentTarget
    lastPointerIdRef.current = e.pointerId
    enableNoSelect()
  }

  // ---- Click replay helpers (for armed-but-not-dragged)
  const CLICKABLE_SELECTOR = [
    'button',
    'a[href]',
    '[role="button"]',
    'input[type="button"]',
    'input[type="submit"]',
    'input[type="reset"]',
    'input[type="checkbox"]',
    'input[type="radio"]',
    'label',
    '[onclick]',
    '[data-click]',
    '[data-action]',
    '[data-trigger-click]',
  ].join(',')

  const getBestClickTarget = (startEl) => {
    if (!startEl) return null
    const clickable = startEl.closest?.(CLICKABLE_SELECTOR)
    return clickable || startEl
  }

  const createClickEvent = (x, y) =>
    new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      composed: true,
      clientX: x,
      clientY: y,
      altKey: lastModsRef.current.altKey,
      ctrlKey: lastModsRef.current.ctrlKey,
      metaKey: lastModsRef.current.metaKey,
      shiftKey: lastModsRef.current.shiftKey,
      button: lastModsRef.current.button ?? 0,
      view: window,
    })

  const ensureClickFires = (downEl, x, y) => {
    const fromPoint = document.elementFromPoint?.(x, y)
    const candidate = getBestClickTarget(fromPoint || downEl)
    if (candidate) candidate.dispatchEvent(createClickEvent(x, y))
  }

  // ---- Short-lived, scoped click suppression after a REAL drag ----
  const CLICK_SUPPRESS_RADIUS = 24 // px
  const CLICK_SUPPRESS_MS = 500

  function clickSuppressor(e) {
    const guard = suppressGuardRef.current
    if (!guard.active) return
    const now = Date.now()
    const dx = e.clientX - guard.x
    const dy = e.clientY - guard.y
    if (now <= guard.until && (dx*dx + dy*dy) <= CLICK_SUPPRESS_RADIUS*CLICK_SUPPRESS_RADIUS) {
      e.stopPropagation()
      e.preventDefault()
    }
  }

  const armClickSuppression = (x, y) => {
    const prev = suppressGuardRef.current
    if (prev.tid) clearTimeout(prev.tid)

    const until = Date.now() + CLICK_SUPPRESS_MS
    const tid = setTimeout(() => {
      suppressGuardRef.current = { active:false, x:0, y:0, until:0, tid:null }
    }, CLICK_SUPPRESS_MS)

    suppressGuardRef.current = { active:true, x, y, until, tid }
    window.addEventListener('click', clickSuppressor, { capture:true, once:true }) // NOSONAR S2819
  }

  // ---------- Viewport (PointerEvents) ----------
  const onPointerDown = (e) => {
    const ptr = e.pointerType || 'mouse'
    if (!isViewportDragAllowed(ptr)) return
    if (e.button !== 0) return
    if (closestInteractive(e.target)) return

    viewportDragRef.current = { active:true, armed:false, lastX:e.clientX, lastY:e.clientY, pointerType:ptr }
    downXYRef.current = { x: e.clientX, y: e.clientY }
    draggedBeyondClickRef.current = false
    downTargetRef.current = e.target
    startedAtZeroRef.current = Math.abs(movePxRef.current) <= START_EPS

    // remember mods for a potential synthetic click
    lastModsRef.current = {
      altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey, button: e.button,
    }

    setIsScrubbing(true)
    showBarNow()
    // DO NOT preventDefault on down; allows native click when we never arm
  }

  const onPointerMove = (e) => {
    const d = viewportDragRef.current
    if (!d.active) return

    // Mouse: button released mid-drag
    if (e.pointerType === 'mouse' && e.buttons === 0) {
      d.active = false
      d.armed = false
      setIsScrubbing(false)
      disableNoSelect()
      return
    }

    const batch = e.getCoalescedEvents?.() ?? [e]
    let lastX = d.lastX
    let lastY = d.lastY
    for (const ev of batch) {
      const distX = ev.clientX - downXYRef.current.x
      const distY = ev.clientY - downXYRef.current.y

      if (!d.armed) {
        const armSlop = d.pointerType === 'touch' ? ARM_SLOP_TOUCH : ARM_SLOP_MOUSE
        if (Math.abs(distX) >= armSlop || Math.abs(distY) >= armSlop) {
          armDrag(e)
        }
      }

      if (d.armed) {
        const dx = ev.clientX - lastX
        if (dx) applyMoveDX(dx)
        e.preventDefault() // avoid page scroll while dragging
      }

      const clickSlop = d.pointerType === 'touch' ? CLICK_SLOP_TOUCH : CLICK_SLOP_MOUSE
      if (Math.abs(distX) > clickSlop || Math.abs(distY) > clickSlop) {
        draggedBeyondClickRef.current = true
      }

      lastX = ev.clientX
      lastY = ev.clientY
    }
    d.lastX = lastX
    d.lastY = lastY
  }

  const onPointerUp = () => {
    const d = viewportDragRef.current
    const wasArmed = d.armed
    const endX = d.lastX
    const endY = d.lastY
    const downEl = downTargetRef.current

    d.active = false
    d.armed = false
    setIsScrubbing(false)
    disableNoSelect()

    // restore snap-to-end if we began at (near) zero
    maybeSnapToEnd()

    if (wasArmed) {
      if (draggedBeyondClickRef.current) {
        armClickSuppression(endX, endY) // real drag: suppress just the stray up-click nearby
      } else {
        // armed but not dragged: synthesize a click on a sensible ancestor
        ensureClickFires(downEl, endX, endY)
      }
    }

    draggedBeyondClickRef.current = false
    downTargetRef.current = null
  }

  // Mouse fallback — no-op when PointerEvents exist
  const onMouseDown = () => {}

  // ---------- Scrollbar geometry ----------
  const getThumbWidth = (railW) => {
    if (!railW || !contentWidth) return 0
    const minThumb = 28
    const ratio = pageWidth > 0 ? pageWidth / contentWidth : 0
    return Math.max(minThumb, Math.floor(railW * ratio))
  }
  const getThumbLeft = (railW) => {
    if (!railW || !contentWidth) return 0
    const tw = getThumbWidth(railW)
    const maxLeft = Math.max(0, railW - tw)
    const scrollable = Math.max(1, contentWidth - pageWidth)
    const scrolled = -movePxRef.current
    const ratio = scrollable > 0 ? scrolled / scrollable : 0
    return clamp(Math.round(ratio * maxLeft), 0, maxLeft)
  }

  // ---------- Scrollbar drag (mouse & touch) ----------
  const startRailDrag = (clientX, startLeft, railW) => {
    railDragRef.current = { active:true, startX:clientX, startLeft, railW }
    setIsScrubbing(true)
    window.addEventListener('pointermove', onRailDragMove, { capture:true, passive:false })
    window.addEventListener('pointerup', onRailDragUp, { capture:true })
    window.addEventListener('mousemove', onMouseRailDragMove, true)
    window.addEventListener('mouseup', onMouseRailDragUp, true)
  }

  const applyRailDelta = (dx, startLeft, railW) => {
    const tw = getThumbWidth(railW)
    const maxLeft = Math.max(0, railW - tw)
    const newLeft = clamp(startLeft + dx, 0, maxLeft)
    const scrollable = Math.max(1, contentWidth - pageWidth)
    const ratio = maxLeft > 0 ? newLeft / maxLeft : 0
    const newScroll = ratio * scrollable
    updateScroll(-newScroll)
  }

  const onRailDragMove = (ev) => {
    const { active, startX, startLeft, railW } = railDragRef.current
    if (!active) return
    const dx = ev.clientX - startX
    applyRailDelta(dx, startLeft, railW)
    ev.preventDefault()
  }
  const onRailDragUp = () => {
    railDragRef.current.active = false
    setIsScrubbing(false)
    window.removeEventListener('pointermove', onRailDragMove, { capture:true })
    window.removeEventListener('pointerup', onRailDragUp, { capture:true })
    // keep parity with viewport drag: snap if we started near zero and ended near end
    maybeSnapToEnd()
  }
  const onMouseRailDragMove = (ev) => {
    const { active, startX, startLeft, railW } = railDragRef.current
    if (!active) return
    const dx = ev.clientX - startX
    applyRailDelta(dx, startLeft, railW)
    ev.preventDefault()
  }
  const onMouseRailDragUp = () => {
    railDragRef.current.active = false
    setIsScrubbing(false)
    window.removeEventListener('mousemove', onMouseRailDragMove, true)
    window.removeEventListener('mouseup', onMouseRailDragUp, true)
    maybeSnapToEnd()
  }

  const thumbPointerDown = (railElGetter) => (e) => {
    if (!enabled) return
    const rail = railElGetter?.()
    if (!rail) return
    const railW = rail.clientWidth || 0
    const startLeft = getThumbLeft(railW)
    startedAtZeroRef.current = Math.abs(movePxRef.current) <= START_EPS
    e.currentTarget.setPointerCapture?.(e.pointerId)
    startRailDrag(e.clientX, startLeft, railW)
    e.preventDefault()
    e.stopPropagation()
  }
  const thumbMouseDown = (railElGetter) => (e) => {
    if (!enabled) return
    const rail = railElGetter?.()
    if (!rail) return
    const railW = rail.clientWidth || 0
    const startLeft = getThumbLeft(railW)
    startedAtZeroRef.current = Math.abs(movePxRef.current) <= START_EPS
    startRailDrag(e.clientX, startLeft, railW)
    e.preventDefault()
    e.stopPropagation()
  }

  const railPointerDown = (railElGetter) => (e) => {
    if (!enabled) return
    const rail = railElGetter?.()
    if (!rail) return
    const railW = rail.clientWidth || 0
    const rect = rail.getBoundingClientRect()
    const tw = getThumbWidth(railW)
    const maxLeft = Math.max(0, railW - tw)
    const clickLeft = clamp(e.clientX - rect.left - tw / 2, 0, maxLeft)

    startedAtZeroRef.current = Math.abs(movePxRef.current) <= START_EPS

    const scrollable = Math.max(1, contentWidth - pageWidth)
    const ratio = maxLeft > 0 ? clickLeft / maxLeft : 0
    updateScroll(-ratio * scrollable)

    showBarNow()
    startRailDrag(e.clientX, clickLeft, railW)
    e.preventDefault()
    e.stopPropagation()
  }
  const railMouseDown = (railElGetter) => (e) => railPointerDown(railElGetter)(e)

  const goToPage = (p) => {
    const last = Math.max(0, numPages - 1)
    const idx = clamp(p, 0, last)
    let target = idx === last ? endNow() : -(idx * pageStride)
    if (idx === 0 && contentWRef.current > pageWRef.current) {
      target = Math.min(0, -START_EPS)
    }
    updateScroll(target)
  }

  return {
    movePx,
    setMovePx,
    setMovePxSync,

    viewportRef,

    viewportPointer: { onPointerDown, onPointerMove, onPointerUp },
    viewportMouse:  { onMouseDown }, // no-op (PointerEvents path is primary)

    thumbPointer: { onPointerDown: thumbPointerDown, onMouseDown: thumbMouseDown },
    railPointer:  { onPointerDown: railPointerDown, onMouseDown: railMouseDown },

    barVisible,
    showBarNow,
    hideBarNow,
    isScrubbing,

    thumbWidth: getThumbWidth,
    thumbLeft:  getThumbLeft,

    goToPage,
    nearestPageIndex,
  }
}
