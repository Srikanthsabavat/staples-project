import React from 'react'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../../utility/helpers'
import { SegmentedControlsMobileItemContainer, TextContainer, Label, SubLabel } from '../SegmentedControls.styles'

export const SegmentedControlsMobileItem = (props) => {
  const { onSelect, index, selectedIndex, item, size } = props
  return (
    <SegmentedControlsMobileItemContainer
      data-sui
      key={index}
      selected={index === selectedIndex}
      onClick={() => onSelect && onSelect(index)}
      role="tab"
      aria-label={item.label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
            onSelect && onSelect(index)
        }
        }}
      aria-selected={index === selectedIndex}
      isListItem={true}
    >
        {item.icon}
        <TextContainer>
          <Label size={size}>
            {item.label.length > 13 ? `${item.label.slice(0, 13)}…` : item.label}
          </Label>
          { item?.subLabel && <SubLabel size={size}>
            {item.subLabel.length > 30 ? `${item.subLabel.slice(0, 30)}…` : item.subLabel}
          </SubLabel>}
        </TextContainer>
    </SegmentedControlsMobileItemContainer>
  )
}