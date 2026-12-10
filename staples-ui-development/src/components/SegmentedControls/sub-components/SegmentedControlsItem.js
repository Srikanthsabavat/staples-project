import React from 'react'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../../utility/helpers'
import { SegmentedControlsItemContainer, FirstLine, Label, SubLabel, TextContainer } from '../SegmentedControls.styles'


export const SegmentedControlsItem = (props) => {
  const { onSelect, index, selectedIndex, item, isStacked, responsiveWidth } = props
  return (
    <SegmentedControlsItemContainer
      data-sui
      key={index}
      selected={index === selectedIndex}
      onClick={() => onSelect && onSelect(index)}
      role="tab"
      aria-label={`${item.label}${item.subLabel ? ' ' + item.subLabel : ''}`}
      tabIndex={0}
      onKeyDown={(e) => {
      if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
          onSelect && onSelect(index)
      }
      }}
      aria-selected={index === selectedIndex}
      isStacked={isStacked}
      responsiveWidth={responsiveWidth}
    >
        <TextContainer isStacked={isStacked}>{isStacked && item.icon}</TextContainer>
        <FirstLine>
          {!isStacked && item.icon}
          <Label
            title={item.label}
            selected={index === selectedIndex}
          >
             {item.label.length > 13 ? `${item.label.slice(0, 13)}…` : item.label}
          </Label>
        </FirstLine>
        {item?.subLabel && <SubLabel title={item.subLabel}>
          {item.subLabel.length > 30 ? `${item.subLabel.slice(0, 30)}…` : item.subLabel}
        </SubLabel>}
    </SegmentedControlsItemContainer>
  )
}
