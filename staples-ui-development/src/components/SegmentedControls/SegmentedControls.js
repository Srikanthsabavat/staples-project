import PropTypes from 'prop-types'
import React, { useState } from 'react'
import MiniCaretRightIcon from '../../icons/mini-caret-right'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { Modal } from '../Modal/Modal'
import {
  SegmentedControlsContainer,
  SegmentedControlsMobileItemContainer,
  TextContainer,
  Label,
  SubLabel,
  SegmentedControlsMobileContainer,
  SlidingHighlight,
  SegmentedControlsItemWrapper,
} from './SegmentedControls.styles'
import { SegmentedControlsItem } from './sub-components/SegmentedControlsItem'
import { SegmentedControlsMobileItem } from './sub-components/SegmentedControlsItemSmall'

const getItemKey = (item, index) => `${item.label}-${index}`

const SegmentedControls = ({
  items,
  selectedIndex = 0,
  onSelect = null,
  isStacked = false,
  size = 'lg',
  responsiveWidth = false,
  modalTitle = 'What coupons would you like to view?',
}) => {
  const [showModal, setShowModal] = useState(false)

  const filteredItems = items.filter((item) => item && item.label)

  const handleChange = () => {
    setShowModal(true)
  }

  const handleClose = () => {
    setShowModal(false)
  }

  const handleOnSelect = (index) => {
    if (onSelect) {
      onSelect(index)
    }
    setShowModal(false)
  }

  const handleKeyDown = (e) => {
    if (!showModal && getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      setShowModal(true)
    }
  }

  // Calculate highlight position and width for the sliding effect
  const [highlightStyle, setHighlightStyle] = useState({ left: 0, width: 0 })
  const itemRefs = React.useRef([])

  // Helper to update highlight position
  const updateHighlight = () => {
    if (size === 'lg' && itemRefs.current[selectedIndex]) {
      const node = itemRefs.current[selectedIndex]
      setHighlightStyle({
        left: node.offsetLeft,
        width: node.offsetWidth,
      })
    }
  }

  React.useEffect(() => {
    updateHighlight()
    // Listen for window resize to update highlight
    if (size === 'lg') {
      window.addEventListener('resize', updateHighlight)
      return () => window.removeEventListener('resize', updateHighlight)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, filteredItems.length, size])

  return (
    <>
      {/* Desktop SegmentedControls View */}
      {size === 'lg' && (
        <SegmentedControlsContainer
          data-sui
          role="tablist"
        >
          {/* Sliding highlight */}
          <SlidingHighlight
            style={{
              left: highlightStyle.left,
              width: highlightStyle.width,
            }}
            aria-hidden="true"
          />
          {filteredItems.map((item, index) => (
            <SegmentedControlsItemWrapper
              key={getItemKey(item, index)}
              ref={el => (itemRefs.current[index] = el)}
            >
              <SegmentedControlsItem
                index={index}
                selectedIndex={selectedIndex}
                onSelect={onSelect}
                item={item}
                isStacked={isStacked}
                responsiveWidth={responsiveWidth}
              />
            </SegmentedControlsItemWrapper>
          ))}
        </SegmentedControlsContainer>
      )}

      {size === 'xs' && (
        <>
          <SegmentedControlsMobileItemContainer
            data-sui
            onClick={handleChange}
            role="button"
            tabIndex={0}
            isStacked={isStacked}
            isListItem={false}
            onKeyDown={handleKeyDown}
            selected = { filteredItems[selectedIndex] }
          >
            {filteredItems[selectedIndex]?.icon}
            <TextContainer>
              <Label size={size}>
                {filteredItems[selectedIndex]
                  ? filteredItems[selectedIndex].label
                  : filteredItems[0].label}
              </Label>
              {filteredItems[selectedIndex] &&
                filteredItems[selectedIndex]?.subLabel && (
                  <SubLabel size={size}>
                    {filteredItems[selectedIndex]
                      ? filteredItems[selectedIndex].subLabel
                      : filteredItems[0].subLabel}
                  </SubLabel>
                )}
            </TextContainer>
            <MiniCaretRightIcon
              alt-hidden={true}
              size={24}
            />
          </SegmentedControlsMobileItemContainer>
          <Modal
            data-sui
            height="auto"
            showModal={showModal}
            placement="bottom"
            hasCloseButton={true}
            onClose={handleClose}
          >
            <Modal.Header>
              <Label>{modalTitle}</Label>
            </Modal.Header>
            <Modal.Body>
              <SegmentedControlsMobileContainer size={size}>
                {filteredItems.map((item, index) => (
                  <SegmentedControlsMobileItem
                    key={getItemKey(item, index)}
                    index={index}
                    selectedIndex={selectedIndex}
                    onSelect={handleOnSelect}
                    item={item}
                    size={size}
                  />
                ))}
              </SegmentedControlsMobileContainer>
            </Modal.Body>
          </Modal>
        </>
      )}
    </>
  )
}

SegmentedControls.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.node,
      label: PropTypes.string.isRequired,
      subLabel: PropTypes.string,
    })
  ).isRequired,
  selectedIndex: PropTypes.number,
  onSelect: PropTypes.func,
  isStacked: PropTypes.bool,
  size: PropTypes.string,
  responsiveWidth: PropTypes.bool,
  modalTitle: PropTypes.string,
}

export default SegmentedControls
