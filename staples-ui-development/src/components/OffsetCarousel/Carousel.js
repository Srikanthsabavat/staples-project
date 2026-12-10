import PropTypes from 'prop-types'
import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useCallback,
} from 'react'
import { flushSync } from 'react-dom'

import CaretThinRightIcon from '../../icons/caret-thin-right'
import { getInitialBreakpoint, getEventKey, CANON_TO_EVENT_KEY } from '../../utility/helpers'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { OverlayScrollbar } from '../OverlayScrollbar/OverlayScrollbar'
import useInertiaScroll from '../OverlayScrollbar/useInertiaScroll'
import useOverlayScrollbar from '../OverlayScrollbar/useOverlayScrollbar'
import { Arrow } from './Arrow'
import {
  MainContainer,
  CarouselContainer,
  CarouselItem,
  Viewport,
  Content,
  Placeholder,
  DynamicLoadTile,
  DynamicLoadButton,
} from './Carousel.styles'
import { Dots } from './Dots'

const approxEqual = (a, b, eps = 0.5) => Math.abs((a ?? 0) - (b ?? 0)) <= eps

export function Carousel({
  gap = 12,
  title = null,
  arrowPosition = 'out',
  onArrowClick = () => { },
  showDots = false,
  showArrows = undefined,
  arrowSize = 'lg',
  children = null,
  tileMargin = 0,
  numTilesByBreakpoint = {
    xs: 1,
    sm: 2,
    md: 4,
    lg: 5,
  },
  customCSS = null,
  id = '',
  height = null,
  moveToPage = -1,
  lazyLoad = false,
  dynamicLoad = false,
  enableScroll = true,
  variant = 'dark',
  ariaName = 'Content Slider',
  isArrowDisabled = false,
  ...rest
}) {

  const childArr = useMemo(() => React.Children.toArray(children), [children])

  const containerRef = useRef(null)
  const viewportNodeRef = useRef(null)
  const contentRef = useRef(null)
  const railRef = useRef(null)
  const cardRef = useRef([])
  const lastAppliedMoveToPage = useRef(null)
  const pendingDynamicLoadItemIndexRef = useRef(null)
  const pendingDynamicLoadPageRef = useRef(null)
  const previousLoadedCountRef = useRef(React.Children.toArray(children).length)

  const [breakpoint, setBreakPoint] = useState(getInitialBreakpoint())
  const [page, setPage] = useState(0)
  const [numPages, setNumPages] = useState(1)
  const [pageWidth, setPageWidth] = useState(0)
  const [cardWidth, setCardWidth] = useState(0)
  const [contentWidth, setContentWidth] = useState(0)

  const [tilesGeom, setTilesGeom] = useState([])
  const [tab, setTab] = useState({})
  const [showPlaceHolder, setShowPlaceHolder] = useState(false)
  const [focusedSrArrow, setFocusedSrArrow] = useState(null)

  const renderArrow = showArrows ?? breakpoint !== 'xs'
  const tilesPerPage = useMemo(
    () => Math.max(1, Number(numTilesByBreakpoint?.[breakpoint]) || 1),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [breakpoint, numTilesByBreakpoint?.[breakpoint]]
  )

  const [tiles, setTiles] = useState(
    lazyLoad ? childArr.slice(0, tilesPerPage) : childArr
  )
  const totalItems = lazyLoad ? tiles.length : childArr.length

  const ICON_W = 32
  const BUFFER = 8
  const EPS = 2
  const arrowGutter = useMemo(() => (
    arrowPosition === 'in' ? 0 :
      arrowPosition === 'half' ? Math.ceil(ICON_W / 2) :
        ICON_W + BUFFER + EPS
  ), [arrowPosition])

  const rightArrowId = `${id || 'carousel'}-arrow-right`
  const leftArrowId = `${id || 'carousel'}-arrow-left`
  const viewportId = `${id || 'carousel'}-viewport`
  const contentId = `${id || 'carousel'}-list`
  const titleId = title ? `${id || 'carousel'}-heading` : undefined
  const statusId = `${id || 'carousel'}-status`

  const {
    movePx,
    setMovePxSync,
    viewportRef,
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
    pageWidth,
    contentWidth,
    numPages,
    page,
    setPage,
    lazyForwardFetch: (nearest) => {
      if (lazyLoad) ensureTiles(nearest, false)
    },
  })

  const getViewportMin = useCallback(
    () => -Math.max(0, contentWidth - pageWidth),
    [contentWidth, pageWidth]
  )
  const inertia = useInertiaScroll({
    movePx,
    setMovePxSync,
    getViewportMin,
    onPointerDownBase: viewportPointer.onPointerDown,
    onPointerMoveBase: viewportPointer.onPointerMove,
    onPointerUpBase: viewportPointer.onPointerUp,
  })

  const viewLeft = -movePx
  const vpW = pageWidth
  const viewRight = viewLeft + vpW
  const VIS_EPS = 1
  const isIndexVisible = (i) => {
    const g = tilesGeom[i]
    if (!g) return true
    return g.right > (viewLeft + VIS_EPS) && g.left < (viewRight - VIS_EPS)
  }

  const hasOverflow = contentWidth > pageWidth
  const maxNegative = -(Math.max(0, contentWidth - pageWidth))
  const atBeginningByOffset = Math.abs(movePx) <= EPS
  const atEndByOffset = movePx <= (maxNegative + EPS)
  const loadedPageCount = Math.max(1, Math.ceil(totalItems / tilesPerPage))

  const arrowsMayAppear = renderArrow && (hasOverflow || dynamicLoad)
  const leftVisible = arrowsMayAppear && !atBeginningByOffset
  const rightVisible = arrowsMayAppear
  const showLoadMoreTile = dynamicLoad && !rightVisible
  const atEnd = !dynamicLoad && atEndByOffset
  const rightArrowLoadsMore = dynamicLoad && atEndByOffset
  const rightArrowLabel = dynamicLoad && atEndByOffset ? 'Load more content' : 'Next page of slider'

  const leftDisabled = isArrowDisabled || atBeginningByOffset
  const rightDisabled = isArrowDisabled || atEnd
  const padL = leftVisible ? arrowGutter : 0
  const padR = rightVisible ? arrowGutter : 0

  const notifyArrowClick = useCallback((targetPage, shouldLoadMore = false) => {
    const totalPages = dynamicLoad ? loadedPageCount : numPages
    onArrowClick(targetPage, totalPages, shouldLoadMore)
  }, [dynamicLoad, loadedPageCount, numPages, onArrowClick])

  const ensureTiles = useCallback(
    (targetPage, sync = false) => {
      if (!lazyLoad) return false
      const need = (targetPage + 1) * tilesPerPage
      if (tiles.length >= need) return false
      const nextTiles = childArr.slice(0, Math.min(need, childArr.length))
      if (sync) {
        flushSync(() => setTiles(nextTiles))
      } else {
        setTiles(nextTiles)
      }
      return true
    },
    // Keep both length and array dependencies for defensive child collection updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lazyLoad, tiles.length, tilesPerPage, childArr.length, childArr]
  )

  const computeTargetOffset = useCallback(
    (p) => {
      const per = tilesPerPage
      const i = p * per
      const vpW0 = viewportNodeRef.current?.clientWidth || 0
      const sw = contentRef.current?.scrollWidth || 0
      if (vpW0 === 0 || sw === 0) return movePx || 0

      const gapAllowance = (per - 1) * gap + per * (tileMargin * 2)
      const tileW = Math.max(0, (vpW0 - gapAllowance) / per)
      const step = tileW + 2 * tileMargin + gap
      const ideal = -(i * step)
      const maxNeg = -Math.max(0, sw - vpW0)
      return Math.max(Math.min(ideal, 0), maxNeg)
    },
    [tilesPerPage, gap, tileMargin, movePx]
  )

  const snapToPage = useCallback(
    (p) => {
      const last = Math.max(0, numPages - 1)
      const page_ = Math.max(0, Math.min(p, last))
      if (page_ !== page) {
        flushSync(() => setPage(page_))
      }
      requestAnimationFrame(() => {
        const target = computeTargetOffset(page_)
        if (!approxEqual(movePx, target, 0.5)) {
          setMovePxSync(target)
        }
        requestAnimationFrame(() => {
          const target2 = computeTargetOffset(page_)
          if (!approxEqual(movePx, target2, 0.5)) {
            setMovePxSync(target2)
          }
        })
      })
    },
    [numPages, page, computeTargetOffset, setMovePxSync, movePx]
  )

  const setViewportRef = useCallback(
    (el) => {
      viewportNodeRef.current = el
      viewportRef(el)
    },
    [viewportRef]
  )

  const changePage = useCallback(
    (newPage, shouldLoadMore = false) => {
      if (newPage > page) ensureTiles(newPage, true)
      notifyArrowClick(newPage, shouldLoadMore)
      snapToPage(newPage)
    },
    [page, ensureTiles, snapToPage, notifyArrowClick]
  )

  const changeContainer = useCallback(() => {
    const vpW0 = viewportNodeRef.current?.clientWidth || 0
    const per = tilesPerPage
    const gapAllowance = (per - 1) * gap + per * (tileMargin * 2)
    const calcCardWidth = Math.max(0, (vpW0 - gapAllowance) / per)
    setPageWidth(vpW0)
    setCardWidth(calcCardWidth)
  }, [tilesPerPage, gap, tileMargin])

  const focusFirstItemInPage = (p) => {
    const byIndex = p * tilesPerPage
    const sourceLen = (lazyLoad ? tiles.length : childArr.length)
    const idx = Math.max(0, Math.min(sourceLen - 1, byIndex))
    const el = cardRef.current[idx + 1]
    if (!el) return
    const selector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',')
    requestAnimationFrame(() => {
      const focusable = el.querySelector?.(selector) || el
      focusable?.focus?.({ preventScroll: true })
    })
  }

  const focusLastItemInPage = (p) => {
    const sourceLen = (lazyLoad ? tiles.length : childArr.length)
    const lastIndexForPage = ((p + 1) * tilesPerPage) - 1
    const idx = Math.max(0, Math.min(sourceLen - 1, lastIndexForPage))
    focusItemAtIndex(idx)
  }

  const focusItemAtIndex = useCallback((idx) => {
    const el = cardRef.current[idx + 1]
    if (!el) return
    const selector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',')

    requestAnimationFrame(() => {
      const focusable = el.querySelector?.(selector) || el
      focusable?.focus?.({ preventScroll: true })
    })
  }, [])

  useEffect(() => {
    const per = tilesPerPage
    const loadedCount = lazyLoad ? tiles.length : childArr.length
    const pages = Math.max(1, Math.ceil(loadedCount / per) + (dynamicLoad ? 1 : 0))
    setNumPages(pages)
  }, [tiles.length, childArr.length, tilesPerPage, lazyLoad, dynamicLoad])

  useLayoutEffect(() => {
    const loadedCount = lazyLoad ? tiles.length : childArr.length
    const previousLoadedCount = previousLoadedCountRef.current
    previousLoadedCountRef.current = loadedCount

    const pendingItemIndex = pendingDynamicLoadItemIndexRef.current
    const pendingPage = pendingDynamicLoadPageRef.current
    if (!dynamicLoad || (pendingItemIndex == null && pendingPage == null) || loadedCount <= previousLoadedCount) return

    const loadedPages = Math.max(1, Math.ceil(loadedCount / tilesPerPage))
    const targetIndex = pendingItemIndex == null
      ? null
      : Math.max(0, Math.min(pendingItemIndex, loadedCount - 1))
    const targetPage = targetIndex == null
      ? Math.max(0, Math.min(pendingPage, loadedPages - 1))
      : Math.floor(targetIndex / tilesPerPage)

    pendingDynamicLoadItemIndexRef.current = null
    pendingDynamicLoadPageRef.current = null
    requestAnimationFrame(() => {
      snapToPage(targetPage)
      if (targetIndex == null) {
        notifyArrowClick(targetPage)
        focusFirstItemInPage(targetPage)
      } else {
        focusItemAtIndex(targetIndex)
      }
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [childArr.length, dynamicLoad, focusItemAtIndex, lazyLoad, notifyArrowClick, snapToPage, tiles.length, tilesPerPage])

  useEffect(() => {
    if (tab.direction === 'fwd') {
      setShowPlaceHolder(false)
      setTab((prev) => ({ card: (prev.card ?? 0) + 1, direction: 'fwd' }))
    } else if (tab.direction === 'bck') {
      setTab((prev) => ({ ...prev, direction: 'fwd' }))
    }
  }, [page, tilesPerPage, tab.direction])

  useEffect(() => {
    if (moveToPage >= 0 && moveToPage < numPages) {
      if (lastAppliedMoveToPage.current === moveToPage && page === moveToPage) return
      lastAppliedMoveToPage.current = moveToPage
      if (moveToPage !== page) snapToPage(moveToPage)
      notifyArrowClick(moveToPage)
    }
  }, [moveToPage, numPages, page, snapToPage, notifyArrowClick])

  useEffect(() => {
    if (isScrubbing || inertia.isGliding) return
    const vpW0 = viewportNodeRef.current?.clientWidth || 0
    const sw = contentRef.current?.scrollWidth || 0
    const min = -Math.max(0, sw - vpW0)
    const clamped = Math.max(min, Math.min(0, movePx))
    if (vpW0 && sw && !approxEqual(movePx, clamped, 0.5)) {
      setMovePxSync(clamped)
    }
  }, [contentWidth, pageWidth, page, isScrubbing, inertia.isGliding, setMovePxSync, movePx])

  useLayoutEffect(() => {
    const el = contentRef.current
    if (!el) return
    const measure = () => {
      const sw = el.scrollWidth || 0
      const next = sw ? Math.ceil(sw) : 0
      if (Math.abs(next - contentWidth) > 0.5) setContentWidth(next)
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [contentRef, cardWidth, gap, tileMargin, tiles.length, contentWidth])

  useLayoutEffect(() => {
    const vp = viewportNodeRef.current
    if (!vp) return
    const compute = () => changeContainer()
    compute()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(compute)
    ro.observe(vp)
    return () => ro.disconnect()
  }, [
    viewportRef,
    breakpoint,
    gap,
    tileMargin,
    tilesPerPage,
    lazyLoad,
    tiles.length,
    childArr.length,
    dynamicLoad,
    changeContainer,
  ])

  useLayoutEffect(() => {
    const nodes = (lazyLoad ? tiles : childArr)
    const els = nodes.map((_, i) => cardRef.current[i + 1]).filter(Boolean)
    if (!els.length) return
    const geom = els.map((el) => {
      const left = el.offsetLeft
      const right = left + el.offsetWidth
      return { left, right }
    })
    setTilesGeom(geom)
  }, [tiles.length, childArr.length, gap, tileMargin, cardWidth, contentWidth, pageWidth, lazyLoad, tiles, childArr])

  // Self-correct alignment when left arrow appears or its gutter changes while not on page 0
  const prevLeftVisibleRef = useRef(leftVisible)
  const prevPadLRef = useRef(padL)
  useLayoutEffect(() => {
    const leftJustAppeared = leftVisible && !prevLeftVisibleRef.current
    const padChanged = padL !== prevPadLRef.current
    prevLeftVisibleRef.current = leftVisible
    prevPadLRef.current = padL
    if ((leftJustAppeared || padChanged) && page > 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const target = computeTargetOffset(page)
          if (!approxEqual(movePx, target, 0.5)) {
            setMovePxSync(target)
          }
        })
      })
    }
  }, [leftVisible, padL, page, computeTargetOffset, movePx, setMovePxSync])

  const animMs = (isScrubbing || inertia.isGliding) ? 0 : 250
  const railW = railRef.current?.clientWidth || 0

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

  const handleLeftKeyPress = (e) => {
    const key = getEventKey(e)
    if (key === CANON_TO_EVENT_KEY.enter || key === CANON_TO_EVENT_KEY.space) {
      e.preventDefault()
      if (isArrowDisabled) return
      inertia.cancelInertia()
      const next = page > 0 ? page - 1 : 0
      changePage(next)
    }
  }
  const handleRightKeyPress = (e) => {
    const key = getEventKey(e)
    if (key === CANON_TO_EVENT_KEY.enter || key === CANON_TO_EVENT_KEY.space) {
      e.preventDefault()
      if (rightDisabled) return
      inertia.cancelInertia()
      const requestedPage = page + 1
      const next = page < numPages - 1 ? requestedPage : numPages - 1
      if (rightArrowLoadsMore) {
        pendingDynamicLoadPageRef.current = requestedPage
        pendingDynamicLoadItemIndexRef.current = null
        notifyArrowClick(Math.max(0, page), true)
        focusLastItemInPage(page)
        return
      }
      if (dynamicLoad) {
        pendingDynamicLoadPageRef.current = requestedPage
        pendingDynamicLoadItemIndexRef.current = null
      }
      changePage(next, dynamicLoad && next >= loadedPageCount - 1)
      requestAnimationFrame(() => {
        focusFirstItemInPage(next)
      })
    }
  }

  // Keep the keyboard/SR interaction path consistent whether visual arrows render or not.
  const showSrArrows = true
  const showSrNextArrow = showSrArrows

  return (
    <MainContainer
      position={arrowPosition}
      enableScroll={enableScroll}
      size={arrowSize}
      id={id}
      customCSS={customCSS}
      ref={containerRef}
      style={height ? { height: `${height}px` } : {}}
      onMouseEnter={() => enableScroll && showBarNow()}
      onMouseMove={() => enableScroll && showBarNow()}
      onMouseLeave={() => enableScroll && hideBarNow()}
      {...rest}
      data-sui
    >
      {title ? <div id={titleId}>{title}</div> : null}

      <Breakpoint onBreakpointChange={setBreakPoint} />

      <CarouselContainer
        tabIndex={-1}
        role="region"
        aria-roledescription="carousel"
        aria-label={title ? undefined : ariaName}
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={statusId}
        padL={padL}
        padR={padR}
      >
        <div
          id={statusId}
          aria-live="polite"
          aria-atomic="true"
          style={srOnly}
        >
          Page {Math.min(page + 1, numPages)} of {numPages}
        </div>
        {showSrArrows && (
          <button
            type="button"
            id={`${id || 'carousel'}-sr-prev`}
            style={srOnly}
            onClick={() => {
              inertia.cancelInertia()
              const next = page > 0 ? page - 1 : 0
              changePage(next)
              if (tab.direction === 'bck') {
                setTab((prev) => ({ ...prev, direction: 'fwd' }))
              }
            }}
            aria-controls={contentId}
            aria-label="Previous page of slider"
            aria-disabled={leftDisabled ? true : undefined}
            disabled={leftDisabled ? true : undefined}
            tabIndex={leftDisabled ? -1 : 0}
            onFocus={() => setFocusedSrArrow('left')}
            onBlur={() => setFocusedSrArrow(null)}
          />
        )}

        {leftVisible ? (
          <Arrow
            id={leftArrowId}
            dir="left"
            size={arrowSize}
            active
            onClick={() => {
              inertia.cancelInertia()
              const next = page > 0 ? page - 1 : 0
              changePage(next)
              if (tab.direction === 'bck') {
                setTab((prev) => ({ ...prev, direction: 'fwd' }))
              }
            }}
            onKeyPress={handleLeftKeyPress}
            variant={variant}
            position={arrowPosition}
            isArrowDisabled={leftDisabled}
            aria-controls={contentId}
            aria-label="Previous page of slider"
            aria-disabled={leftDisabled ? true : undefined}
            disabled={leftDisabled ? true : undefined}
            tabIndex={-1}
            ariaHidden
            isSrFocused={focusedSrArrow === 'left'}
          />
        ) : null}

        <Viewport
          id={viewportId}
          ref={setViewportRef}
          role="group"
          aria-label={ariaName}
          onPointerDown={inertia.onPointerDown}
          onPointerMove={inertia.onPointerMove}
          onPointerUp={inertia.onPointerUp}
          onPointerCancel={inertia.onPointerCancel}
          onMouseDown={(e) => { inertia.cancelInertia(); viewportMouse.onMouseDown(e) }}
          onMouseEnter={enableScroll ? showBarNow : undefined}
          onMouseMove={enableScroll ? showBarNow : undefined}
        >
          <Content
            id={contentId}
            role="group"
            aria-label={`${ariaName} - ${totalItems} items total`}
            ref={contentRef}
            gap={gap}
            data-scrubbing={isScrubbing ? 'true' : 'false'}
            data-movepx={Math.round(movePx)}
            style={{
              left: `${movePx}px`,
              transform: 'none',
              transition: animMs ? `left ${animMs}ms ease` : 'none',
            }}
          >
            {(lazyLoad ? tiles : childArr).map((item, index) => {
              const visible = isIndexVisible(index)

              return (
                <CarouselItem
                  key={index}
                  id={`carousel-item-${index}`}
                  role="group"
                  tabIndex={visible ? 0 : -1}
                  tileMargin={tileMargin}
                  cardWidth={cardWidth}
                  ref={(el) => (cardRef.current[index + 1] = el)}
                  aria-label={`Item ${index + 1} of ${totalItems}`}
                  aria-hidden={visible ? undefined : true}
                  inert={visible ? undefined : ''}
                  style={{ pointerEvents: visible ? 'auto' : 'none' }}
                >
                  {item}
                  {showPlaceHolder && tab.direction !== 'bck' && (
                    <Placeholder tabIndex={0} />
                  )}
                </CarouselItem>
              )
            })}
            {showLoadMoreTile && (
              <DynamicLoadTile
                role="group"
                aria-label="Load more carousel items"
                aria-hidden
              >
                <DynamicLoadButton
                  type="button"
                  id={`${id || 'carousel'}-load-more`}
                  data-no-drag
                  onPointerDown={(e) => {
                    inertia.cancelInertia()
                    e.stopPropagation()
                  }}
                  onMouseDown={(e) => {
                    inertia.cancelInertia()
                    e.stopPropagation()
                  }}
                  onClick={(e) => {
                    inertia.cancelInertia()
                    const loadMorePage = Math.max(0, page)
                    pendingDynamicLoadItemIndexRef.current = null
                    pendingDynamicLoadPageRef.current = page + 1
                    notifyArrowClick(loadMorePage, true)
                    if (tab.direction === 'bck') {
                      setTab((prev) => ({ ...prev, direction: 'fwd' }))
                    }
                    focusLastItemInPage(page)
                    e.currentTarget.blur()
                  }}
                  aria-controls={contentId}
                  disabled={rightDisabled}
                  aria-disabled={rightDisabled ? true : undefined}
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
            id={`${id || 'carousel'}-sr-next`}
            style={srOnly}
            onClick={() => {
              inertia.cancelInertia()
              const requestedPage = page + 1
              const next = page < numPages - 1 ? requestedPage : numPages - 1
              if (rightArrowLoadsMore) {
                pendingDynamicLoadPageRef.current = requestedPage
                pendingDynamicLoadItemIndexRef.current = null
                notifyArrowClick(Math.max(0, page), true)
                if (tab.direction === 'bck') {
                  setTab((prev) => ({ ...prev, direction: 'fwd' }))
                }
                focusLastItemInPage(page)
                return
              }
              if (dynamicLoad) {
                pendingDynamicLoadPageRef.current = requestedPage
                pendingDynamicLoadItemIndexRef.current = null
              }
              changePage(next, dynamicLoad && next >= loadedPageCount - 1)
              if (tab.direction === 'bck') {
                setTab((prev) => ({ ...prev, direction: 'fwd' }))
              }
              requestAnimationFrame(() => {
                focusFirstItemInPage(next)
              })
            }}
            aria-controls={contentId}
            aria-label={rightArrowLabel}
            aria-disabled={rightDisabled ? true : undefined}
            disabled={rightDisabled ? true : undefined}
            tabIndex={rightDisabled ? -1 : 0}
            onFocus={() => setFocusedSrArrow('right')}
            onBlur={() => setFocusedSrArrow(null)}
          />
        )}

        {rightVisible ? (
          <Arrow
            id={rightArrowId}
            dir="right"
            size={arrowSize}
            active
            onClick={() => {
              inertia.cancelInertia()
              const requestedPage = page + 1
              const next = page < numPages - 1 ? requestedPage : numPages - 1
              if (rightArrowLoadsMore) {
                pendingDynamicLoadPageRef.current = requestedPage
                pendingDynamicLoadItemIndexRef.current = null
                notifyArrowClick(Math.max(0, page), true)
                if (tab.direction === 'bck') {
                  setTab((prev) => ({ ...prev, direction: 'fwd' }))
                }
                focusLastItemInPage(page)
                return
              }
              if (dynamicLoad) {
                pendingDynamicLoadPageRef.current = requestedPage
                pendingDynamicLoadItemIndexRef.current = null
              }
              changePage(next, dynamicLoad && next >= loadedPageCount - 1)
              if (tab.direction === 'bck') {
                setTab((prev) => ({ ...prev, direction: 'fwd' }))
              }
              requestAnimationFrame(() => {
                focusFirstItemInPage(next)
              })
            }}
            onKeyPress={handleRightKeyPress}
            variant={variant}
            position={arrowPosition}
            isArrowDisabled={rightDisabled}
            aria-controls={contentId}
            aria-label={rightArrowLabel}
            aria-disabled={rightDisabled ? true : undefined}
            disabled={rightDisabled ? true : undefined}
            tabIndex={-1}
            ariaHidden
            isSrFocused={focusedSrArrow === 'right'}
          />
        ) : null}
      </CarouselContainer>

      {showDots && (
        <Dots
          numPages={numPages}
          activePage={page}
          onClick={(p) => { inertia.cancelInertia(); changePage(p, dynamicLoad && p >= loadedPageCount - 1) }}
        />
      )}

      {enableScroll && numPages > 1 && hasOverflow && (
        <OverlayScrollbar
          animateThumb={!isScrubbing}
          thumbTransitionMs={300}
          visible={barVisible}
          railRef={railRef}
          paddingLeft={padL}
          paddingRight={padR}
          offsetY={-12}
          height={8}
          hotspotHeight={8}
          thumbWidth={thumbWidth(railW)}
          thumbLeft={thumbLeft(railW)}
          onMouseEnter={showBarNow}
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

Carousel.propTypes = {
  gap: PropTypes.number,
  title: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
  arrowPosition: PropTypes.oneOf(['out', 'half', 'in']),
  arrowSize: PropTypes.oneOf(['sm', 'lg']),
  onArrowClick: PropTypes.func,
  showDots: PropTypes.bool,
  showArrows: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  tileMargin: PropTypes.number,
  numTilesByBreakpoint: PropTypes.object,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  height: PropTypes.number,
  moveToPage: PropTypes.number,
  lazyLoad: PropTypes.bool,
  dynamicLoad: PropTypes.bool,
  enableScroll: PropTypes.bool,
  variant: PropTypes.oneOf(['dark', 'light']),
  ariaName: PropTypes.string,
  isArrowDisabled: PropTypes.bool,
}
