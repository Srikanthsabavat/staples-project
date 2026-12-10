import React, { useRef, useEffect } from 'react'
import {
  PopoverMenu,
  PopoverMenuBottom,
} from '../Table.styles'

const MENU_ITEM_HEIGHT = 34
const MENU_BORDER_HEIGHT = 2

const getMenuBoundaries = (anchorEl) => {
  const table = anchorEl?.closest?.('table')
  const headerRect = table?.querySelector?.('thead')?.getBoundingClientRect?.()
  const containerRect = table?.parentElement?.getBoundingClientRect?.()
  const viewportHeight =
    typeof window === 'undefined'
      ? Number.POSITIVE_INFINITY
      : window.innerHeight || document.documentElement.clientHeight

  return {
    top: headerRect?.bottom || 0,
    bottom: Math.min(containerRect?.bottom || viewportHeight, viewportHeight),
  }
}

const getMenuPosition = (anchorEl, itemCount = 0, isBottomRow = false) => {
  if (isBottomRow) {
    return {
      top: 'auto',
      bottom: '0',
      transform: 'none',
    }
  }

  const anchorRect = anchorEl?.getBoundingClientRect?.()
  if (!anchorRect) {
    return {
      top: '0',
      bottom: 'auto',
      transform: 'none',
    }
  }

  const menuHeight =
    Math.max(itemCount, 1) * MENU_ITEM_HEIGHT + MENU_BORDER_HEIGHT
  const centeredMenuOffset = menuHeight / 2
  const menuBoundaries = getMenuBoundaries(anchorEl)
  const spaceAbove = anchorRect.top - menuBoundaries.top
  const spaceBelow = menuBoundaries.bottom - anchorRect.bottom

  if (spaceAbove < centeredMenuOffset && spaceBelow >= menuHeight) {
    return {
      top: '0',
      bottom: 'auto',
      transform: 'none',
    }
  }

  if (spaceBelow < centeredMenuOffset && spaceAbove >= menuHeight) {
    return {
      top: 'auto',
      bottom: '0',
      transform: 'none',
    }
  }

  return {
    top: '50%',
    bottom: 'auto',
    transform: 'translateY(-50%)',
  }
}

const Popover = ({ isOpen, onClose, anchorEl, children, isBottomRow, onBlur }) => {
  const popoverRef = useRef()

  const handleClickOutside = (event) => {
    if (popoverRef.current && !popoverRef.current.contains(event.target)) {
      onClose()
    }
  }

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!isOpen) {
    return null
  }

  const menuPosition = getMenuPosition(
    anchorEl,
    React.Children.count(children),
    isBottomRow
  )

  if (isBottomRow) {
    return (
      <PopoverMenuBottom
        data-sui
        data-testid="popover-menu"
        isOpen={isOpen}
        ref={popoverRef}
        tabIndex={-1}
        onBlur={onBlur}
      >
        {children}
      </PopoverMenuBottom>
    )
  }

  return (
    <PopoverMenu
      data-sui
      data-testid="popover-menu"
      isOpen={isOpen}
      ref={popoverRef}
      top={menuPosition.top}
      bottom={menuPosition.bottom}
      transform={menuPosition.transform}
      tabIndex={-1}
      onBlur={onBlur}
    >
      {children}
    </PopoverMenu>
  )
}

export default Popover
