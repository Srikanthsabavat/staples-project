import React, { useState, useRef } from 'react'
import CopyIcon from '../../../icons/copy'
import DeleteIcon from '../../../icons/delete'
import EditIcon from '../../../icons/edit'
import InformationCircleIcon from '../../../icons/information-circle'
import MoreTopIcon from '../../../icons/more-top'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../../utility/helpers'
import { Button } from '../../Button/Button'
import {
  PopoverMenuItem,
  IconContainer,
  PopoverContainer,
} from '../Table.styles'
import PopoverMenu from './PopoverMenu'

const Menu = ({ row, onClickHandler, isBottomRow, showEdit, showDelete, showCopy, showMore, rowIndex }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const firstItemRef = useRef(null)

  const handlePopoverClick = (event, fromKeyboard = false) => {
    setIsOpen(true)
    setAnchorEl(event.currentTarget)
    if (fromKeyboard) {
      setTimeout(() => {
        if (firstItemRef.current) {
          firstItemRef.current.focus()
        }
      }, 0)
    }
  }

  const handleClosePopover = () => {
    setIsOpen(false)
    setAnchorEl(null)
  }

  const handleHeaderKeyDown = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      handlePopoverClick(e, true)
    }
  }

  const handleMenuItemKeyDown = (e, action) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      e.preventDefault()
      onClickHandler(row, action)
    }
  }

  return (
    <PopoverContainer data-sui>
      <Button
        style={{ margin: 0 }}
        onClick={handlePopoverClick}
        onKeyDown={handleHeaderKeyDown}
        aria-label={`row ${rowIndex + 1} action menu`}
        variant="text"
        size="xs"
        iconOnly
        data-testid="menu-icon"
      >
        <MoreTopIcon
          color="color_gray_400"
        />
      </Button>
      <PopoverMenu
        tabIndex={-1}
        isOpen={isOpen}
        onClose={handleClosePopover}
        data-testid="popover-menu-container"
        anchorEl={anchorEl}
        isBottomRow={isBottomRow}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            handleClosePopover()
          }
        }}
      >
        {showEdit && (
          <PopoverMenuItem
            ref={firstItemRef}
            tabIndex={0}
            onClick={() => onClickHandler(row, 'edit')}
            onKeyDown={(e) => handleMenuItemKeyDown(e, 'edit')}
            data-testid="edit-menu-item"
          >
            <IconContainer>
              <EditIcon
                size={16}
                color="color_gray_400"
              />
            </IconContainer>
            Edit
          </PopoverMenuItem>
        )}
        {showDelete && (
          <PopoverMenuItem
            tabIndex={0}
            onClick={() => onClickHandler(row, 'delete')}
            onKeyDown={(e) => handleMenuItemKeyDown(e, 'delete')}
            data-testid="delete-menu-item"
          >
            <IconContainer>
              <DeleteIcon
                size={16}
                color="color_gray_400"
              />
            </IconContainer>
            Delete
          </PopoverMenuItem>
        )}
        {showCopy && (
          <PopoverMenuItem
            tabIndex={0}
            onClick={() => onClickHandler(row, 'copy')}
            onKeyDown={(e) => handleMenuItemKeyDown(e, 'copy')}
            data-testid="copy-menu-item"
          >
            <IconContainer>
              <CopyIcon
                size={16}
                color="color_gray_400"
              />
            </IconContainer>
            Copy
          </PopoverMenuItem>
        )}
        {showMore && (
          <PopoverMenuItem
            tabIndex={0}
            onClick={() => onClickHandler(row, 'info')}
            onKeyDown={(e) => handleMenuItemKeyDown(e, 'info')}
            data-testid="info-menu-item"
          >
            <IconContainer>
              <InformationCircleIcon
                size={16}
                color="color_gray_400"
              />
            </IconContainer>
            More details
          </PopoverMenuItem>
        )}
      </PopoverMenu>
    </PopoverContainer>
  )
}
export default Menu
