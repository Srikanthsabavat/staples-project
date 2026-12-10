import PropTypes from 'prop-types'
import React, { useContext } from 'react'
import CloseIcon from '../../../icons/close'
import { KEYCODES } from '../../../utility/helpers'
import {
  Header as StyledHeader,
  HeaderContent,
  DragHandle,
  Close,
} from '../BottomSheet.styles'
import { BottomSheetContext } from '../BottomSheetContext'

const Header = ({ children, customCSS, onClose: propOnClose, id }) => {
  const { close, onDragStart, onHeaderClick, isExpanded } = useContext(BottomSheetContext)
  const handleClose = propOnClose || close

  const keyPressHandler = (e) => {
    if (e.which === KEYCODES.space || e.which === KEYCODES.enter) {
      e.preventDefault()
      onHeaderClick(e)
    }
  }
  return (
    <StyledHeader
      data-sui
      data-testid="bottomsheet-header"
      customCSS={customCSS}
      onMouseDown={onDragStart}
      onTouchStart={onDragStart}
      onClick={onHeaderClick}
      isExpanded={isExpanded}
    >
      <DragHandle
        aria-label='Shrink and expand dialog'
        aria-expanded={isExpanded}
        tabIndex={0}
        role='button'
        onKeyDown={keyPressHandler}
        data-testid="drag-handle"
      />
      <HeaderContent>
        <div>{children}</div>



            <Close
              onClick={handleClose}
              tabIndex="0"
              id={`${id}-closeBtn`}
              aria-label={'dialog, close'}
            >
              <CloseIcon
                id={`${id}-close=bottom-sheet-icon`}
                size={16}
                color={'color_black'}
              />
            </Close>



      </HeaderContent>
    </StyledHeader>
  )
}

Header.propTypes = {
  children: PropTypes.node.isRequired,
  customCSS: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  onClose: PropTypes.func,
}

export default Header
