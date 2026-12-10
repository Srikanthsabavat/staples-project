/* eslint-disable react-hooks/exhaustive-deps */
import difference from 'lodash/difference'
import uniq from 'lodash/uniq'
import { useCallback, useState, useEffect, useRef } from 'react'
import { CANON_TO_EVENT_KEY, checkWindow, getBreakpoint, getEventKey, getInitialBreakpoint } from './helpers'
import ScrollbarUtil from './ScrollbarManager'

const TIMEOUT_TIMER = 100
export function useWindowDimensions() {
  const getWindowDimensions = () => {
    const { innerWidth: width, innerHeight: height } = window
    return {
      width,
      height,
    }
  }
  const [resizeTimeout, setResizeTimeout] = useState(null)
  const [windowDimensions, setWindowDimensions] = useState(
    getWindowDimensions()
  )

  function handleResize() {
    setWindowDimensions(getWindowDimensions())
  }

  useEffect(() => {
    if (checkWindow()) window.addEventListener('resize', resizeThrottler)
    return () => {
      if (checkWindow()) window.removeEventListener('resize', resizeThrottler)
    }
  })

  function resizeThrottler() {
    if (!resizeTimeout) {
      setResizeTimeout(true)
      setTimeout(() => {
        setResizeTimeout(null)
        handleResize()
      }, TIMEOUT_TIMER)
    }
  }

  return windowDimensions
}

export function useBreakpoint() {
  const [resizeTimeout, setResizeTimeout] = useState(null)
  const [breakpoint, setBreakpoint] = useState(getInitialBreakpoint())

  function handleResize() {
    setBreakpoint(getBreakpoint())
  }
  useEffect(() => {
    setBreakpoint(getBreakpoint())
    if (checkWindow()) window.addEventListener('resize', resizeThrottler)
    return () => {
      if (checkWindow()) window.removeEventListener('resize', resizeThrottler)
    }
  }, [])

  function resizeThrottler() {
    if (!resizeTimeout) {
      setResizeTimeout(true)
      setTimeout(() => {
        setResizeTimeout(null)
        handleResize()
      }, TIMEOUT_TIMER)
    }
  }

  return breakpoint
}

export function useFocus() {
  const compRef = useRef(null)
  const setFocus = () => {
    if (compRef.current) compRef.current.focus()
  }
  return [compRef, setFocus]
}

export function useCustomKeypress({ itemList, clickHandler, optRef }) {
  function handleKeypressEvent({ e, index, isDisabled }) {
    const isSpaceEnterKey = getEventKey(e) === CANON_TO_EVENT_KEY.space || (getEventKey(e) === CANON_TO_EVENT_KEY.enter && !isDisabled)
    const isRightAndDownArrowKey = getEventKey(e) === CANON_TO_EVENT_KEY.down || getEventKey(e) === CANON_TO_EVENT_KEY.right
    const isLeftAndUpArrowKey = getEventKey(e) === CANON_TO_EVENT_KEY.left || getEventKey(e) === CANON_TO_EVENT_KEY.up

    if (isSpaceEnterKey) {
      clickHandler(e, index)
    }

    if (isRightAndDownArrowKey) {
      e.preventDefault()
      nextFocus(e, index, itemList, clickHandler, optRef)
    }

    if (isLeftAndUpArrowKey) {
      e.preventDefault()
      prevFocus(e, index, itemList, clickHandler, optRef)
    }
  }

  const nextFocus = (e, index, itemList, clickHandler, optRef) => {
    if (index !== itemList.length - 1) {
      let nextIndex = index + 1
      while (
        (nextIndex < itemList.length && itemList[nextIndex].disabled) ||
        (nextIndex < itemList.length &&
          itemList[nextIndex].props?.children?.props?.type === 'disabled')
      ) {
        nextIndex++
      }
      if (nextIndex < itemList.length) {
        focusAndSelect(e, nextIndex, clickHandler, optRef)
      }
    } else {
      let firstIndex = 0
      while (
        (firstIndex < itemList.length && itemList[firstIndex].disabled) ||
        firstIndex < itemList[firstIndex].props?.children?.props?.type ==
          'disabled'
      ) {
        firstIndex++
      }
      if (firstIndex < itemList.length) {
        focusAndSelect(e, firstIndex, clickHandler, optRef)
      }
    }
  }

  const prevFocus = (e, index, itemList, clickHandler, optRef) => {
    if (index !== 0) {
      let prevIndex = index - 1
      while (
        (prevIndex >= 0 && itemList[prevIndex].disabled) ||
        (prevIndex >= 0 &&
          itemList[prevIndex].props?.children?.props?.type === 'disabled')
      ) {
        prevIndex--
      }
      if (prevIndex >= 0) {
        focusAndSelect(e, prevIndex, clickHandler, optRef)
      }
    } else {
      let lastIndex = itemList.length - 1
      while (
        (lastIndex >= 0 && itemList[lastIndex].disabled) ||
        (lastIndex >= 0 &&
          itemList[lastIndex].props?.children?.props?.type === 'disabled')
      ) {
        lastIndex--
      }
      if (lastIndex >= 0) {
        focusAndSelect(e, lastIndex, clickHandler, optRef)
      }
    }
  }

  const focusAndSelect = (e, index, clickHandler, optRef) => {
    clickHandler(e, index)
    optRef[index].focus()
  }

  return {
    handleKeypressEvent,
  }
}
export const useSelected = (initialState, disabledRows, MAX_SELECTION) => {
  const [selected, setSelected] = useState(initialState)
  const [isOverLimit, setIsOverLimit] = useState(false)

  const add = useCallback(
    (items, isShiftSelect) => {
      const totalAllowCount = isShiftSelect ? MAX_SELECTION + 1 : MAX_SELECTION
      const allRows = items.filter(
        (selectedRow) => !disabledRows.includes(selectedRow)
      )
      const selectedCount = selected.length
      const currentSelectedCount = allRows.length
      const totalCount = selectedCount + currentSelectedCount
      if (totalCount <= totalAllowCount) {
        setIsOverLimit(false)
        setSelected((oldList) => uniq([...oldList, ...allRows]))
      } else if (selectedCount <= totalAllowCount) {
        const allowToAdd = totalAllowCount - selectedCount
        const addItems = allRows.slice(0, allowToAdd)
        setSelected((oldList) => uniq([...oldList, ...addItems]))
        setIsOverLimit(allowToAdd < allRows.length)
      }
    },
    [setSelected, selected, setIsOverLimit]
  )

  const remove = useCallback(
    (items) => {
      setSelected((oldList) => difference(oldList, items))
    },
    [setSelected]
  )

  const change = useCallback(
    (addOrRemove, items, isShiftSelect) => {
      if (addOrRemove) {
        add(items, isShiftSelect)
      } else {
        remove(items)
      }
    },
    [add, remove]
  )

  const clear = useCallback(() => setSelected([]), [setSelected])

  return { selected, add, remove, clear, change, isOverLimit }
}

export const useShiftSelected = (initialState, change) => {
  const [previousSelected, setPreviousSelected] = useState(null)

  const onChange = useCallback(
    (event, item) => {
      if (previousSelected === null) {
        setPreviousSelected(item)
        change(event.target.checked, [item], false)
        return
      }

      if (event.nativeEvent.shiftKey) {
        const start = item
        const end = previousSelected
        setPreviousSelected(item)
        change(
          event.target.checked,
          initialState.slice(Math.min(start, end), Math.max(start, end) + 1),
          true
        )
        return
      } else {
        setPreviousSelected(item)
        change(event.target.checked, [item], false)
      }
    },
    [change, initialState, previousSelected, setPreviousSelected]
  )

  return onChange
}

export function useDebounce(callback, delay) {
  const timeoutRef = useRef(null)

  function debouncedFunction(...args) {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      callback(...args)
    }, delay)
  }

  return debouncedFunction
}

/**
 * useScrollbarLock(ownerId, active = true)
 *   • ownerId – unique string to identify this lock
 *   • active – enable on mount if truthy; toggles on changes
 */
export function useScrollbarLock(ownerId, active = false, debug = false) {
  useEffect(() => {
    if (debug) {
      ScrollbarUtil.enableLogging()
    } else {
      ScrollbarUtil.disableLogging()
    }
  }, [debug])
  useEffect(() => {
    if (active) {
      ScrollbarUtil.disableScroll(ownerId)
    }
    return () => {
      if (active) {
        ScrollbarUtil.enableScroll(ownerId)
      }
    }
  }, [ownerId, active])
}

export function useHeaderOffset({ id, elementRef, margin = 24 }) {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const target = id ? document.getElementById(id) : elementRef?.current
    if (!target) {
      setOffset(margin)
      return
    }

    const update = () => {
      const rect = target.getBoundingClientRect()
      setOffset(rect.bottom + margin)
    }

    // observe size changes
    const observer = new ResizeObserver(update)
    observer.observe(target)

    // also update on scroll/resizes in case layout shifts
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)

    // initial measurement
    update()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [id, elementRef, margin])

  return offset
}
