import PropTypes from 'prop-types'
import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  useLayoutEffect,
  useMemo,
} from 'react'
import CaretThinRightIcon from '../../icons/caret-thin-right'
import {
  CANON_TO_EVENT_KEY,
  getEventKey,
  getInitialBreakpoint,
} from '../../utility/helpers'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { OverlayScrollbar } from '../OverlayScrollbar/OverlayScrollbar'
import useInertiaScroll from '../OverlayScrollbar/useInertiaScroll'
import useOverlayScrollbar from '../OverlayScrollbar/useOverlayScrollbar'
import { Arrow } from './Arrow'
import {
  MainContainer,
  CarouselContainer,
  Viewport,
  Content,
  CarouselItem,
  DynamicLoadTile,
  DynamicLoadButton,
} from './Carousel.styles'
import { Dots } from './Dots'

export function OffsetCarousel({
  children = null,
  arrowPosition = 'out',
  showDots = false,
  showArrows = undefined,
  arrowSize = 'lg',
  customCSS = null,
  id = '',
  pageWidth = null,
  repeatWidth = null,
  gap = 12,
  title = null,
  onArrowClick = () => { },
  height = null,
  isTabContent = false,
  moveToPage = -1,
  focusable = true,
  allowRightArrowClick = false,
  dynamicLoad = false,
  enableScroll = true,
  variant = 'dark',
  ariaName = 'slider',
  isArrowDisabled = false,
  disablePartiallyVisibleTiles = false,
  ...rest
}) {

  const flatChildren = useMemo(
    () => React.Children.toArray(children).flat(Infinity),
    [children]
  )
  const totalItems = flatChildren.length

  // refs
  const viewportElRef = useRef(null)
  const contentRef = useRef(null)
  const railRef = useRef(null)
  const cardsRef = useRef([])
  const pendingDynamicLoadItemIndexRef = useRef(null)
  const pendingDynamicLoadPageRef = useRef(null)
  const pendingDynamicLoadCountRef = useRef(null)
  const pendingDynamicLoadMeasuredRef = useRef(false)

  // state
  const [breakpoint, setBreakPoint] = useState(getInitialBreakpoint())
  const [windowSize, setWindowSize] = useState(0)
  const [page, setPage] = useState(0)
  const [numPages, setNumPages] = useState(1)
  const [distance, setDistance] = useState(0) // cosmetic stride for scrollbar
  const [vpW, setVpW] = useState(0)
  const [ctW, setCtW] = useState(0)

  // per-tile geometry (relative to Content)
  const [tilesGeom, setTilesGeom] = useState([])
  const [focusedSrArrow, setFocusedSrArrow] = useState(null)

  // computed page anchors (in content coordinates; non-negative)
  const [pageAnchors, setPageAnchors] = useState([0])

  // will focus after snap settles (RIGHT-only)
  const pendingFocusPageRef = useRef(null)
  const pendingFocusFromPageRef = useRef(null)

  const renderArrow = showArrows ?? breakpoint !== 'xs'

  // ids
  const rightArrowId = `${id || 'offset-carousel'}-arrow-right`
  const leftArrowId = `${id || 'offset-carousel'}-arrow-left`
  const viewportId = `${id || 'offset-carousel'}-viewport`
  const listId = `${id || 'offset-carousel'}-list`
  const titleId = title ? `${id || 'offset-carousel'}-heading` : undefined
  const statusId = `${id || 'offset-carousel'}-status`

  // overlay scrollbar
  const {
    movePx,
    setMovePxSync,
    viewportRef: hookViewportRef,
    viewportPointer,
    viewportMouse,
    thumbPointer,
    railPointer,
    barVisible,
    showBarNow,
    hideBarNow,
    thumbWidth,
    thumbLeft,
    isScrubbing,
  } = useOverlayScrollbar({
    breakpoint,
    enabled: true,
    pageWidth: vpW,
    contentWidth: ctW,
    gap: 0,
    stride: distance, // visual stride only
    numPages,
    page,
    setPage,
  })

  const setViewportRef = useCallback(
    (el) => {
      viewportElRef.current = el
      hookViewportRef(el)
    },
    [hookViewportRef]
  )

  // measure viewport and content
  useLayoutEffect(() => {
    const vp = viewportElRef.current
    const ct = contentRef.current
    if (!vp || !ct) return

    const measure = () => {
      setVpW(vp.clientWidth || 0)
      setCtW(ct.scrollWidth || ct.clientWidth || 0)
    }
    measure()

    const ro1 = new ResizeObserver(measure)
    const ro2 = new ResizeObserver(measure)
    ro1.observe(vp)
    ro2.observe(ct)
    return () => {
      ro1.disconnect()
      ro2.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flatChildren, gap])

  // recompute a cosmetic stride to keep the thumb behavior familiar
  const recomputePagingStride = useCallback(() => {
    const vw = viewportElRef.current?.clientWidth || 0

    const finalPageWidth =
      pageWidth != null && pageWidth !== 0
        ? pageWidth
        : repeatWidth != null && repeatWidth !== 0
          ? Math.max(0, vw - repeatWidth)
          : vw

    const stride = finalPageWidth > 0 ? finalPageWidth : vw
    setDistance(stride)
  }, [pageWidth, repeatWidth])

  useLayoutEffect(() => {
    recomputePagingStride()
  }, [vpW, ctW, breakpoint, windowSize, totalItems, recomputePagingStride])

  // measure each tile (left/right in content coords)
  useLayoutEffect(() => {
    const nodes = cardsRef.current
    if (!nodes?.length) return
    const geom = nodes.map((el) => {
      if (!el) return { left: 0, right: 0 }
      const left = Math.round(el.offsetLeft)
      const right = left + Math.round(el.offsetWidth)
      return { left, right }
    })
    setTilesGeom(geom)
  }, [flatChildren, vpW, ctW, gap])

  // helpers
  const clampToBounds = useCallback(
    (x) => {
      const maxNeg = -Math.max(0, ctW - vpW)
      return Math.max(Math.min(x, 0), maxNeg)
    },
    [ctW, vpW]
  )

  const getTrueEndNow = () => {
    const vw = viewportElRef.current?.clientWidth || 0
    const cw = contentRef.current?.scrollWidth || contentRef.current?.clientWidth || 0
    return -Math.max(0, cw - vw)
  }

  // compute anchors so every page starts with a full tile and partials move to next page
  const computePageAnchors = useCallback(() => {
    const EPS = 0.5

    if (!tilesGeom.length || vpW <= 0 || ctW <= vpW + EPS) {
      setPageAnchors([0])
      setNumPages(1)
      return
    }

    // Determine width step consistent with scrollbar/paging stride
    const vw = viewportElRef.current?.clientWidth || vpW
    const finalPageWidth =
      pageWidth != null && pageWidth !== 0
        ? pageWidth
        : repeatWidth != null && repeatWidth !== 0
          ? Math.max(0, vw - repeatWidth)
          : vw
    const widthStep = finalPageWidth > 0 ? finalPageWidth : vw

    const maxStart = Math.max(0, ctW - vpW)
    const anchors = []

    const norm = (x) => Math.min(Math.max(0, Math.floor(x)), maxStart)

    let i = 0
    while (i < tilesGeom.length) {
      const start = norm(tilesGeom[i].left)
      if (anchors.length === 0 || start > anchors[anchors.length - 1] + EPS) {
        anchors.push(start)
      }

      const viewRight = start + vpW

      // advance while tiles are fully visible in this window
      let j = i
      while (j < tilesGeom.length && tilesGeom[j].right <= viewRight + EPS) {
        j++
      }

      if (j >= tilesGeom.length) break

      // If the very first tile does not fully fit in this window, step by width
      const firstTileDidNotFit = tilesGeom[i].right > viewRight + EPS

      let nextStart = firstTileDidNotFit
        ? norm(start + widthStep)
        : norm(tilesGeom[j].left)

      // Guard against duplicates or stalling
      if (nextStart <= anchors[anchors.length - 1] + EPS) {
        // Fallback to width step to ensure progress
        nextStart = norm(anchors[anchors.length - 1] + widthStep)
        if (nextStart <= anchors[anchors.length - 1] + EPS) break
      }

      anchors.push(nextStart)

      // Move i to the first tile whose left is at or beyond nextStart
      while (i < tilesGeom.length && tilesGeom[i].left < nextStart - EPS) {
        i++
      }
    }

    setPageAnchors(anchors)
    setNumPages(Math.max(1, anchors.length))
  }, [tilesGeom, vpW, ctW, pageWidth, repeatWidth])

  useLayoutEffect(() => {
    computePageAnchors()
  }, [computePageAnchors])

  // window helpers (ANCHOR-BASED, not movePx)
  const getViewWindowForPage = useCallback((p) => {
    const last = Math.max(0, (pageAnchors.length || 1) - 1)
    const start = p >= last ? Math.max(0, ctW - vpW) : pageAnchors[p] ?? 0
    const targetMovePx = clampToBounds(-start)
    const viewLeft = -targetMovePx
    const viewRight = viewLeft + vpW
    return { viewLeft, viewRight }
  }, [pageAnchors, clampToBounds, ctW, vpW])

  const firstIndexForPage = useCallback((p) => {
    if (!tilesGeom?.length) return 0
    const { viewLeft } = getViewWindowForPage(p)
    const EPS = 1
    for (let i = 0; i < tilesGeom.length; i++) {
      const g = tilesGeom[i]
      if (!g) continue
      if (g.right > (viewLeft + EPS)) return i
    }
    return Math.max(0, tilesGeom.length - 1)
  }, [tilesGeom, getViewWindowForPage])

  const firstNewIndexForPage = useCallback((p, fromPage) => {
    if (fromPage == null || p <= fromPage || !tilesGeom?.length) {
      return firstIndexForPage(p)
    }

    const { viewLeft, viewRight } = getViewWindowForPage(p)
    const { viewRight: previousViewRight } = getViewWindowForPage(fromPage)
    const EPS = 1
    for (let i = 0; i < tilesGeom.length; i++) {
      const g = tilesGeom[i]
      if (!g) continue
      const overlapsTargetPage = g.left < (viewRight - EPS) && g.right > (viewLeft + EPS)
      const startsAfterPreviousPage = g.left >= previousViewRight - EPS
      if (overlapsTargetPage && startsAfterPreviousPage) return i
    }

    return firstIndexForPage(p)
  }, [firstIndexForPage, getViewWindowForPage, tilesGeom])

  // NEW: live viewport window based on current movePx
  const getViewWindowNow = useCallback(() => {
    const viewLeft = -movePx
    const viewRight = viewLeft + vpW
    return { viewLeft, viewRight }
  }, [movePx, vpW])

  // NEW: range of tiles that visually overlap the current viewport
  const visibleRange = useMemo(() => {
    if (!tilesGeom?.length || vpW <= 0) return { first: 0, last: -1 }
    const { viewLeft, viewRight } = getViewWindowNow()
    const EPS = 1
    let first = -1
    let last = -1
    for (let i = 0; i < tilesGeom.length; i++) {
      const g = tilesGeom[i]
      if (!g) continue
      const overlaps = g.left < (viewRight - EPS) && g.right > (viewLeft + EPS)
      if (overlaps) {
        if (first === -1) first = i
        last = i
      } else if (last !== -1 && g.left >= viewRight) {
        break
      }
    }
    if (first === -1) return { first: 0, last: -1 }
    return { first, last }
  }, [tilesGeom, getViewWindowNow, vpW])

  const currentViewWindow = useMemo(
    () => getViewWindowNow(),
    [getViewWindowNow]
  )

  const focusFirstItemInPage = useCallback((p) => {
    const idx = firstIndexForPage(p)
    const itemEl = cardsRef.current?.[idx]
    if (!itemEl) return

    const selector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',')

    requestAnimationFrame(() => {
      const focusableEl = itemEl.querySelector?.(selector) || itemEl
      if (focusableEl && typeof focusableEl.focus === 'function') {
        focusableEl.focus({ preventScroll: true })
      }
    })
  }, [firstIndexForPage])

  const focusItemAtIndex = useCallback((idx) => {
    const itemEl = cardsRef.current?.[idx]
    if (!itemEl) return

    const selector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',')

    const focusTarget = () => {
      const focusableEl = itemEl.querySelector?.(selector) || itemEl
      if (focusableEl && typeof focusableEl.focus === 'function') {
        focusableEl.focus({ preventScroll: true })
      }
    }

    focusTarget()
    requestAnimationFrame(focusTarget)
  }, [])

  const focusFirstNewItemInPage = useCallback((p, fromPage) => {
    const idx = firstNewIndexForPage(p, fromPage)
    focusItemAtIndex(idx)
  }, [firstNewIndexForPage, focusItemAtIndex])

  const focusLastItemInCurrentPage = useCallback(() => {
    const fallbackIndex = firstIndexForPage(page)
    const lastVisibleIndex = visibleRange.last >= visibleRange.first
      ? visibleRange.last
      : fallbackIndex
    const lastLoadedIndex = Math.max(0, totalItems - 1)
    focusItemAtIndex(Math.max(0, Math.min(lastVisibleIndex, lastLoadedIndex)))
  }, [firstIndexForPage, focusItemAtIndex, page, totalItems, visibleRange.first, visibleRange.last])

  const pageForItemIndex = useCallback((idx) => {
    const targetGeom = tilesGeom?.[idx]
    if (!targetGeom || !pageAnchors?.length) return Math.max(0, numPages - 1)

    const EPS = 1
    let targetPage = 0
    for (let i = 0; i < pageAnchors.length; i++) {
      if (pageAnchors[i] <= targetGeom.left + EPS) {
        targetPage = i
      } else {
        break
      }
    }

    return Math.max(0, Math.min(targetPage, Math.max(0, numPages - 1)))
  }, [numPages, pageAnchors, tilesGeom])

  // Snap without implicit focus changes
  const snapToPage = useCallback(
    (p) => {
      const last = Math.max(0, (pageAnchors.length || 1) - 1)
      const nextPage = Math.max(0, Math.min(p, last))
      setPage(nextPage)

      const start = pageAnchors[nextPage] ?? 0
      const target1 = clampToBounds(-start)
      setMovePxSync(target1)

      if (nextPage === last) {
        requestAnimationFrame(() => {
          const endNow = getTrueEndNow()
          if (Math.abs(endNow - target1) > 0.5) setMovePxSync(endNow)
        })
      }
    },
    [pageAnchors, clampToBounds, setMovePxSync]
  )

  // edges and arrow visibility
  const hasOverflow = ctW > vpW + 0.5
  const maxNeg = -Math.max(0, ctW - vpW)
  const atStart = Math.abs(movePx - 0) <= 2
  const atEndByOffset = Math.abs(movePx - maxNeg) <= 2
  const atEnd = !dynamicLoad && atEndByOffset

  const notifyArrowClick = useCallback((targetPage, shouldLoadMore = false) => {
    onArrowClick(targetPage, numPages, shouldLoadMore)
  }, [numPages, onArrowClick])

  // After movePx settles, move focus if pending (RIGHT-only)
  useEffect(() => {
    const pending = pendingFocusPageRef.current
    if (pending == null) return
    const fromPage = pendingFocusFromPageRef.current

    const start = pageAnchors[pending] ?? 0
    const expected = clampToBounds(-start)
    const close =
      Math.abs(movePx - expected) < 2 ||
      (pending >= Math.max(0, numPages - 1) && atEndByOffset)

    if (!isScrubbing && close) {
      requestAnimationFrame(() => {
        focusFirstNewItemInPage(pending, fromPage)
      })
      pendingFocusPageRef.current = null
      pendingFocusFromPageRef.current = null
    }
  }, [movePx, isScrubbing, atEndByOffset, numPages, pageAnchors, clampToBounds, focusFirstNewItemInPage])

  // If we reach the end and activeElement is the RIGHT arrow, push focus into last page
  const prevAtEndRef = useRef(atEndByOffset)
  useEffect(() => {
    if (atEndByOffset && !prevAtEndRef.current) {
      const active = document.activeElement
      if (active && active.id === rightArrowId) {
        requestAnimationFrame(() => {
          focusFirstItemInPage(Math.max(0, numPages - 1))
        })
      }
    }
    prevAtEndRef.current = atEndByOffset
  }, [atEndByOffset, numPages, focusFirstItemInPage, rightArrowId])

  // Track rightward paging (fallback focus)
  const prevPageRef = useRef(page)
  useEffect(() => {
    const prev = prevPageRef.current
    if (page > prev && pendingFocusPageRef.current == null && !isScrubbing) {
      focusFirstNewItemInPage(page, prev)
    }
    prevPageRef.current = page
  // Preserve the existing page-driven focus timing; `isScrubbing` is checked inside.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, focusFirstNewItemInPage])

  useLayoutEffect(() => {
    const pendingItemIndex = pendingDynamicLoadItemIndexRef.current
    const pendingPage = pendingDynamicLoadPageRef.current
    if (!dynamicLoad || (pendingItemIndex == null && pendingPage == null)) return
    if (totalItems <= (pendingDynamicLoadCountRef.current ?? 0)) return
    if (tilesGeom.length < totalItems) return

    if (!pendingDynamicLoadMeasuredRef.current) {
      pendingDynamicLoadMeasuredRef.current = true
      return
    }

    const previousLoadedCount = pendingDynamicLoadCountRef.current ?? totalItems
    const targetIndex = pendingItemIndex == null
      ? null
      : Math.max(0, Math.min(pendingItemIndex, totalItems - 1))
    const targetPage = targetIndex == null
      ? Math.max(0, Math.min(pendingPage, Math.max(0, numPages - 1)))
      : pageForItemIndex(targetIndex)
    const previousLoadedItemIndex = Math.max(0, Math.min(previousLoadedCount - 1, totalItems - 1))
    const previousLoadedItemPage = pageForItemIndex(previousLoadedItemIndex)

    pendingDynamicLoadItemIndexRef.current = null
    pendingDynamicLoadPageRef.current = null
    pendingDynamicLoadCountRef.current = null
    pendingDynamicLoadMeasuredRef.current = false
    if (targetIndex == null) {
      snapToPage(previousLoadedItemPage)
      notifyArrowClick(targetPage)
      focusItemAtIndex(previousLoadedItemIndex)
    } else {
      snapToPage(targetPage)
      focusItemAtIndex(targetIndex)
    }
  }, [dynamicLoad, firstIndexForPage, focusItemAtIndex, notifyArrowClick, numPages, pageForItemIndex, snapToPage, tilesGeom.length, totalItems])

  // respond to external move requests
  useEffect(() => {
    if (moveToPage >= 0 && moveToPage < numPages) {
      snapToPage(moveToPage)
      notifyArrowClick(moveToPage)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moveToPage, numPages])

  const arrowsMayAppear = renderArrow && (hasOverflow || dynamicLoad)
  const leftVisible = arrowsMayAppear && !atStart
  const rightVisible = arrowsMayAppear
  const showLoadMoreTile = dynamicLoad && !rightVisible
  const rightArrowLoadsMore = dynamicLoad && atEndByOffset
  const rightArrowLabel = dynamicLoad && atEndByOffset ? 'Load more content' : 'Next page of slider'

  const ICON_W = 32
  const BUFFER = 8
  const arrowGutter = useMemo(() => {
    if (arrowPosition === 'in') return 0
    if (arrowPosition === 'half') return Math.ceil(ICON_W / 2)
    return ICON_W + BUFFER + 1
  }, [arrowPosition])

  const padL = leftVisible ? arrowGutter : 0
  const padR = rightVisible ? arrowGutter : 0

  const railW = railRef.current?.clientWidth || 0

  // Inertia hook (shared)
  const getViewportMin = useCallback(
    () => -Math.max(0, ctW - vpW),
    [ctW, vpW]
  )

  const inertia = useInertiaScroll({
    movePx,
    setMovePxSync,
    getViewportMin,
    onPointerDownBase: viewportPointer.onPointerDown,
    onPointerMoveBase: viewportPointer.onPointerMove,
    onPointerUpBase: viewportPointer.onPointerUp,
  })

  // RIGHT arrow handler
  const onArrowRight = (e) => {
    const requestedPage = page + 1
    const next = Math.min(Math.max(0, numPages - 1), requestedPage)
    if (rightArrowLoadsMore) {
      pendingDynamicLoadPageRef.current = requestedPage
      pendingDynamicLoadItemIndexRef.current = null
      pendingDynamicLoadCountRef.current = totalItems
      pendingDynamicLoadMeasuredRef.current = false
      notifyArrowClick(Math.max(0, page), true)
      pendingFocusPageRef.current = null
      pendingFocusFromPageRef.current = null
      inertia.cancelInertia()
      focusLastItemInCurrentPage()
      if (e?.currentTarget?.blur) e.currentTarget.blur()
      return
    }
    if (dynamicLoad) {
      pendingDynamicLoadPageRef.current = requestedPage
      pendingDynamicLoadItemIndexRef.current = null
      pendingDynamicLoadCountRef.current = totalItems
      pendingDynamicLoadMeasuredRef.current = false
    }
    notifyArrowClick(next, dynamicLoad && next >= numPages - 1)
    pendingFocusPageRef.current = next
    pendingFocusFromPageRef.current = page
    inertia.cancelInertia()
    snapToPage(next)
    if (e?.currentTarget?.blur) e.currentTarget.blur()
  }

  const onLoadMore = (e) => {
    pendingDynamicLoadItemIndexRef.current = null
    pendingDynamicLoadPageRef.current = page + 1
    pendingDynamicLoadCountRef.current = totalItems
    pendingDynamicLoadMeasuredRef.current = false
    notifyArrowClick(Math.max(0, page), true)
    pendingFocusPageRef.current = null
    pendingFocusFromPageRef.current = null
    inertia.cancelInertia()
    focusLastItemInCurrentPage()
    if (e?.currentTarget?.blur) e.currentTarget.blur()
  }

  // LEFT arrow handler
  const onArrowLeft = () => {
    const next = Math.max(0, page - 1)
    notifyArrowClick(next)
    inertia.cancelInertia()
    snapToPage(next)
  }

  // Keyboard on arrows
  const handleBackKeyPress = (e) => {
    const k = getEventKey(e)
    if (k === CANON_TO_EVENT_KEY.space || k === CANON_TO_EVENT_KEY.enter) {
      const next = Math.max(0, page - 1)
      if (!allowRightArrowClick) notifyArrowClick(next)
      inertia.cancelInertia()
      snapToPage(next)
    }
  }
  const handleForwardKeyPress = (e) => {
    const k = getEventKey(e)
    if (k === CANON_TO_EVENT_KEY.space || k === CANON_TO_EVENT_KEY.enter) {
      const requestedPage = page + 1
      const next = Math.min(Math.max(0, numPages - 1), requestedPage)
      if (rightArrowLoadsMore) {
        pendingDynamicLoadPageRef.current = requestedPage
        pendingDynamicLoadItemIndexRef.current = null
        pendingDynamicLoadCountRef.current = totalItems
        pendingDynamicLoadMeasuredRef.current = false
        notifyArrowClick(Math.max(0, page), true)
        pendingFocusPageRef.current = null
        pendingFocusFromPageRef.current = null
        inertia.cancelInertia()
        focusLastItemInCurrentPage()
        return
      }
      if (dynamicLoad) {
        pendingDynamicLoadPageRef.current = requestedPage
        pendingDynamicLoadItemIndexRef.current = null
        pendingDynamicLoadCountRef.current = totalItems
        pendingDynamicLoadMeasuredRef.current = false
      }
      notifyArrowClick(next, dynamicLoad && next >= numPages - 1)
      pendingFocusPageRef.current = next
      pendingFocusFromPageRef.current = page
      inertia.cancelInertia()
      snapToPage(next)
    }
  }
  const handleBackKeyDown = (e) => {
    const k = getEventKey(e)
    if (k === CANON_TO_EVENT_KEY.left) {
      e.preventDefault()
      const next = Math.max(0, page - 1)
      inertia.cancelInertia()
      snapToPage(next)
    }
  }
  const handleForwardKeyDown = (e) => {
    const k = getEventKey(e)
    if (k === CANON_TO_EVENT_KEY.right) {
      e.preventDefault()
      const requestedPage = page + 1
      const next = Math.min(Math.max(0, numPages - 1), requestedPage)
      if (rightArrowLoadsMore) {
        pendingDynamicLoadPageRef.current = requestedPage
        pendingDynamicLoadItemIndexRef.current = null
        pendingDynamicLoadCountRef.current = totalItems
        pendingDynamicLoadMeasuredRef.current = false
        notifyArrowClick(Math.max(0, page), true)
        pendingFocusPageRef.current = null
        pendingFocusFromPageRef.current = null
        inertia.cancelInertia()
        focusLastItemInCurrentPage()
        return
      }
      if (dynamicLoad) {
        pendingDynamicLoadPageRef.current = requestedPage
        pendingDynamicLoadItemIndexRef.current = null
        pendingDynamicLoadCountRef.current = totalItems
        pendingDynamicLoadMeasuredRef.current = false
      }
      pendingFocusPageRef.current = next
      pendingFocusFromPageRef.current = page
      inertia.cancelInertia()
      snapToPage(next)
    }
  }

  // anchor-based transition end: if pending, focus now
  const onContentTransitionEnd = useCallback((e) => {
    if (e.propertyName !== 'left') return
    const pending = pendingFocusPageRef.current
    if (pending == null) return
    const fromPage = pendingFocusFromPageRef.current
    requestAnimationFrame(() => {
      focusFirstNewItemInPage(pending, fromPage)
      pendingFocusPageRef.current = null
      pendingFocusFromPageRef.current = null
    })
  }, [focusFirstNewItemInPage])

  // disable CSS transition when scrubbing or gliding
  const animMs = (isScrubbing || inertia.isGliding) ? 0 : 250

  // SR only style
  const srOnly = {
    position: 'absolute',
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
  }

  // Keep the keyboard/SR interaction path consistent whether visual arrows render or not.
  const showSrArrows = true
  const showSrNextArrow = showSrArrows
  const listItemSetSize = totalItems + (showLoadMoreTile ? 1 : 0)

  return (
    <MainContainer
      size={arrowSize}
      enableScroll={enableScroll}
      position={arrowPosition}
      id={id}
      customCSS={customCSS}
      style={height ? { height: `${height}px` } : {}}
      onMouseEnter={enableScroll ? showBarNow : undefined}
      onMouseLeave={enableScroll ? hideBarNow : undefined}
      onMouseMove={enableScroll ? showBarNow : undefined}
      {...rest}
      data-sui
    >
      {title ? <div id={titleId}>{title}</div> : null}

      <div
        id={statusId}
        aria-live="polite"
        aria-atomic="true"
        style={srOnly}
      >
        Page {Math.min(page + 1, Math.max(1, numPages))} of {Math.max(1, numPages)}
      </div>

      <Breakpoint
        onBreakpointChange={setBreakPoint}
        onResize={setWindowSize}
      />

      <CarouselContainer
        tabIndex={-1}
        role="region"
        aria-roledescription="slider"
        aria-label={title ? undefined : ariaName}
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={statusId}
        padL={padL}
        padR={padR}
      >
        {showSrArrows && (
          <button
            type="button"
            id={`${id || 'offset-carousel'}-sr-prev`}
            style={srOnly}
            onClick={onArrowLeft}
            aria-controls={listId}
            aria-label="Previous page of slider"
            aria-disabled={isArrowDisabled || atStart ? true : undefined}
            disabled={isArrowDisabled || atStart ? true : undefined}
            tabIndex={isArrowDisabled || atStart ? -1 : 0}
            onFocus={() => setFocusedSrArrow('left')}
            onBlur={() => setFocusedSrArrow(null)}
          />
        )}

        {leftVisible ? (
          <Arrow
            id={leftArrowId}
            dir="left"
            size={arrowSize}
            position={arrowPosition}
            active
            onClick={onArrowLeft}
            onKeyPress={handleBackKeyPress}
            onKeyDown={handleBackKeyDown}
            variant={variant}
            isArrowDisabled={isArrowDisabled || atStart}
            aria-controls={listId}
            aria-label="Previous page of slider"
            aria-disabled={isArrowDisabled || atStart ? true : undefined}
            disabled={isArrowDisabled || atStart ? true : undefined}
            tabIndex={-1}
            inert={atStart ? '' : undefined}
            ariaHidden
            isSrFocused={focusedSrArrow === 'left'}
          />
        ) : null}

        <Viewport
          id={viewportId}
          ref={setViewportRef}
          role="group"
          aria-label={ariaName}
          // finger-scrolling: inertia wrapper + pass-through to hook
          onPointerDown={inertia.onPointerDown}
          onPointerMove={inertia.onPointerMove}
          onPointerUp={inertia.onPointerUp}
          onPointerCancel={inertia.onPointerCancel}
          onMouseDown={(e) => { inertia.cancelInertia(); viewportMouse.onMouseDown(e) }}
          onMouseEnter={enableScroll ? showBarNow : undefined}
          onMouseLeave={enableScroll ? hideBarNow : undefined}
          onMouseMove={enableScroll ? showBarNow : undefined}
        >
          <Content
            id={listId}
            role="list"
            aria-label={`${ariaName} - ${totalItems} items total`}
            ref={contentRef}
            gap={gap}
            data-scrubbing={isScrubbing ? 'true' : 'false'}
            data-gliding={inertia.isGliding ? 'true' : 'false'}
            data-movepx={Math.round(movePx)}
            onTransitionEnd={onContentTransitionEnd}
            style={{
              left: `${movePx}px`,
              transform: 'none',
              transition: animMs ? `left ${animMs}ms ease` : 'none',
            }}
          >
            {isTabContent ? (
              children
            ) : (
              flatChildren.map((child, index) => {
                const interactableNow =
                  visibleRange.last >= visibleRange.first &&
                  index >= visibleRange.first &&
                  index <= visibleRange.last &&
                  (
                    !disablePartiallyVisibleTiles ||
                    !tilesGeom[index] ||
                    (
                      tilesGeom[index].left >= currentViewWindow.viewLeft - 1 &&
                      tilesGeom[index].right <= currentViewWindow.viewRight + 1
                    )
                  )

                const pos = index + 1

                return (
                  <CarouselItem
                    key={index}
                    id={`offset-carousel-item-${index}`}
                    role="listitem"
                    ref={(el) => { if (el) cardsRef.current[index] = el }}
                    tabIndex={focusable && interactableNow ? 0 : -1}
                    aria-posinset={pos}
                    aria-setsize={listItemSetSize}
                    aria-label={`Item ${pos} of ${totalItems}`}
                    aria-hidden={interactableNow ? undefined : true}
                    inert={interactableNow ? undefined : ''}
                  >
                    {child}
                  </CarouselItem>
                )
              })
            )}
            {showLoadMoreTile && (
              <DynamicLoadTile
                role="listitem"
                aria-posinset={listItemSetSize}
                aria-setsize={listItemSetSize}
                aria-label="Load more slider items"
                aria-hidden
              >
                <DynamicLoadButton
                  type="button"
                  id={`${id || 'offset-carousel'}-load-more`}
                  data-no-drag
                  onPointerDown={(e) => {
                    inertia.cancelInertia()
                    e.stopPropagation()
                  }}
                  onMouseDown={(e) => {
                    inertia.cancelInertia()
                    e.stopPropagation()
                  }}
                  onClick={onLoadMore}
                  aria-controls={listId}
                  disabled={isArrowDisabled || atEnd}
                  aria-disabled={isArrowDisabled || atEnd ? true : undefined}
                  tabIndex={-1}
                  data-sr-focus={
                    focusedSrArrow === 'right' ? 'true' : undefined
                  }
                >
                  Load more
                  <CaretThinRightIcon
                    size={16}
                    color="color_black"
                  />
                </DynamicLoadButton>
              </DynamicLoadTile>
            )}
          </Content>
        </Viewport>

        {showSrNextArrow && (
          <button
            type="button"
            id={`${id || 'offset-carousel'}-sr-next`}
            style={srOnly}
            onClick={onArrowRight}
            aria-controls={listId}
            aria-label={rightArrowLabel}
            aria-disabled={isArrowDisabled || atEnd ? true : undefined}
            disabled={isArrowDisabled || atEnd ? true : undefined}
            tabIndex={isArrowDisabled || atEnd ? -1 : 0}
            onFocus={() => setFocusedSrArrow('right')}
            onBlur={() => setFocusedSrArrow(null)}
          />
        )}

        {rightVisible ? (
          <Arrow
            id={rightArrowId}
            dir="right"
            size={arrowSize}
            position={arrowPosition}
            active
            onClick={onArrowRight}
            onKeyPress={handleForwardKeyPress}
            onKeyDown={handleForwardKeyDown}
            onMouseDown={(e) => e.preventDefault()} // avoid mouse focus
            variant={variant}
            isArrowDisabled={isArrowDisabled || atEnd}
            aria-controls={listId}
            aria-label={rightArrowLabel}
            aria-disabled={isArrowDisabled || atEnd ? true : undefined}
            disabled={isArrowDisabled || atEnd ? true : undefined}
            tabIndex={-1}
            inert={atEnd ? '' : undefined}
            ariaHidden
            isSrFocused={focusedSrArrow === 'right'}
          />
        ) : null}
      </CarouselContainer>

      {showDots && (
        <Dots
          numPages={numPages}
          activePage={page}
          onClick={(p) => {
            inertia.cancelInertia()
            snapToPage(p)
          }}
        />
      )}

      {enableScroll && numPages > 1 && hasOverflow && (
        <OverlayScrollbar
          animateThumb={!isScrubbing}
          thumbTransitionMs={300}
          visible={barVisible}
          railRef={railRef}
          paddingLeft={leftVisible ? (arrowPosition === 'in' ? 0 : arrowPosition === 'half' ? 20 : 41) : 0}
          paddingRight={arrowsMayAppear ? (arrowPosition === 'in' ? 0 : arrowPosition === 'half' ? 20 : 41) : 0}
          offsetY={-12}
          height={8}
          hotspotHeight={8}
          thumbWidth={thumbWidth(railW)}
          thumbLeft={thumbLeft(railW)}
          onMouseEnter={showBarNow}
          onMouseLeave={hideBarNow}
          onMouseMove={showBarNow}
          onRailPointerDown={railPointer.onPointerDown(() => railRef.current)}
          onRailMouseDown={railPointer.onMouseDown(() => railRef.current)}
          onThumbPointerDown={thumbPointer.onPointerDown(() => railRef.current)}
          onThumbMouseDown={thumbPointer.onMouseDown(() => railRef.current)}
          variant={variant}
        />
      )}
    </MainContainer>
  )
}


OffsetCarousel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  arrowPosition: PropTypes.oneOf(['out', 'half', 'in']),
  showDots: PropTypes.bool,
  showArrows: PropTypes.bool,
  arrowSize: PropTypes.oneOf(['sm', 'lg']),
  customCSS: PropTypes.string,
  id: PropTypes.string,
  pageWidth: PropTypes.number,
  repeatWidth: PropTypes.number,
  gap: PropTypes.number,
  title: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
  onArrowClick: PropTypes.func,
  height: PropTypes.number,
  isTabContent: PropTypes.bool,
  moveToPage: PropTypes.number,
  focusable: PropTypes.bool,
  allowRightArrowClick: PropTypes.bool,
  dynamicLoad: PropTypes.bool,
  enableScroll: PropTypes.bool,
  variant: PropTypes.oneOf(['light', 'dark']),
  ariaName: PropTypes.string,
  isArrowDisabled: PropTypes.bool,
  disablePartiallyVisibleTiles: PropTypes.bool,
}
