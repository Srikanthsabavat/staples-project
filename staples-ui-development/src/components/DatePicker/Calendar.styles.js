import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

const calendarDateBackground = (type) => {
  let returnValue = tokens.color_white
  if (type.isSelectedRange) {
    returnValue = tokens.color_blue_100
  }
  if (type.isToday || (type.isToday && type.isSelectedRange)) {
    returnValue = tokens.color_t_black_100
  }
  if (type.isSelected || type.isDateFrom || type.isDateTo) {
    returnValue = tokens.color_blue_500
  }

  return returnValue
}

const calendarBorderRadius = (type) => {
  let returnValue = '50%'

  if (type.isDateFrom) {
    returnValue = '30px 0 0 30px'
  }
  if (type.isDateTo) {
    returnValue = '0 30px 30px 0'
  }
  if (type.isSelectedRange) {
    returnValue = '0'
  }

  return returnValue
}

const calendarDateColor = (type) => {
  let returnValue = tokens.color_black
  if (type.isBlackoutDay) {
    returnValue = tokens.color_gray_200
  }
  if (type.isToday) {
    returnValue = tokens.color_black
  }
  if (type.isSelected || type.isDateFrom || type.isDateTo) {
    returnValue = tokens.color_white
  }

  return returnValue
}

export const CalendarSquare = styled.div`
  background-color: ${(props) => calendarDateBackground(props)};
  border: 1px solid ${tokens.color_t_white_900};
  border-radius: ${(props) => calendarBorderRadius(props)};
  color: ${(props) => calendarDateColor(props)};
  display: inline-block;
  height: ${({ isBlank }) => (isBlank ? '0' : '41px')};
  line-height: 41px;
  margin: ${(props) => (props.isSelectedRange || props.isDateFrom || props.isDateTo ? '0' : '0 10px')};
  vertical-align: middle;
  ${(props) => props.datePickerType === 'delivery' && 'margin: 0 14px;'}

  ${(props) =>
    props.size === 'xs' &&
    `
    margin: ${props.isSelectedRange || props.isDateFrom || props.isDateTo ? '0' : '0 2px'};
  `}
  
  &:hover {
    background-color: ${({ isBlackoutDay }) => (isBlackoutDay ? `${tokens.color_t_white_900}` : `${tokens.color_navy_200}`)};
    color: ${({ isBlackoutDay }) => (isBlackoutDay ? `${tokens.color_gray_200}` : `${tokens.color_black}`)};
    cursor: ${({ isBlackoutDay }) => (isBlackoutDay ? 'default' : 'pointer')};
  }
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    ${(props) => props.datePickerType === 'delivery' && 'margin: 0 2px;'}
  }
`
export const CalendarArrows = styled.div`
  z-index: 1;
  cursor: pointer;
  width: 32px;
  height: 32px;
  ${(props) => props.hide && 'visibility: hidden;'}
  border-radius: 17px;
  background: ${tokens.color_white};
  text-align: center;
  padding: 8px;
  box-shadow: 0 4px 16px 0 ${tokens.color_t_black_100};
  margin: ${(type) => (type === 'left' ? '0 0 0 8px' : '0 8px 0 0')};

  svg {
    vertical-align: inherit;
  }
`

export const CalendarContainer = styled.div`
  color: ${tokens.color_black};
  font-size: ${(props) =>
    props.size === 'sm' || props.size === 'xs' ? `${typography.size.md}` : `${typography.size.lg}`};
  font-family: ${typography.type.motiva};
  grid-column-start: ${(props) => (props.size === 'sm' || props.size === 'xs' ? '1' : '2')};
  grid-column-end: 4;
  position: relative;
  width: ${(props) => (props.size === 'xs' ? '312px' : '424px')};
  ${(props) => (props.datePickerType === 'delivery') && 'width : 100%;'}
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    ${(props) => props.datePickerType === 'delivery' && 'width : 312px;'}
  }
  > div:last-of-type {
    overflow: hidden;
  }

  ${CalendarArrows} {
    ${(props) =>
    (props.size === 'sm' || props.size === 'xs') &&
    `
    width: 28px;
    height: 28px;
    `}
  }
`

export const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
  div {
    align-items: center;
    display: inherit;
  }
`

export const CalendarSelector = styled.div`
  margin: 0 6px;
  padding: 3px 6px 0 6px;
  cursor: pointer;
  border: 1px solid ${tokens.color_t_white_900};
  font-size: 16px;

  span {
    margin-right: 7px;
  }
`
export const OptionsList = styled.button`
  background-color: ${(props) => (props.selected ? `${tokens.color_blue_100}` : `${tokens.color_t_white_900}`)};
  border-radius: 8px;
  border: 2px solid ${tokens.color_t_white_900};
  border-color: ${(props) => (props.selected && !props.disabled ? `${tokens.color_blue_500}` : `${tokens.color_t_white_900}`)};
  cursor: ${(props) => (!props.disabled ? 'pointer' : 'default')};
  color: ${(props) => (props.disabled && `${tokens.color_gray_400}`)};
  padding: 8px;
  margin: 16px 0;
  text-align: center;
  width: 33.3%;

  &:hover {
    border: 2px solid ${(props) => (props.disabled ? `${tokens.color_t_white_900}` : `${tokens.color_blue_500}`)};
  }
`

export const MMYYContainer = styled.div`
  background-color: ${tokens.color_white};
  opacity: 0;
  padding: 0 16px;
  position: absolute;
  text-align: left;
  transition: z-index 180ms linear, opacity 150ms linear, margin 150ms linear, height 180ms linear;
  left: -9px;
  width: ${(props) => (props.size === 'xs' ? '106%' : '104%')};
  height: ${(props) => (props.size === 'xs' ? '338px' : '340px')};
  opacity: ${(props) => (props.MMYYDropdownStatus ? '1' : '0')};
  margin: ${(props) => (props.MMYYDropdownStatus ? '0' : '-10px 0')};
  z-index: ${(props) => (props.MMYYDropdownStatus ? '1' : '-1')};
  ${OptionsList} {
    display: ${(props) => (props.MMYYDropdownStatus ? 'inline-block' : 'none')};
  }
`

export const WeekContainer = styled.div`
  background-color: ${tokens.color_white};
  padding: 5px 0;
  text-align: center;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 12px;
  width: 100%;

  span {
    font-family: ${typography.type.motiva_light};
    color: ${tokens.color_gray_500};
  }
`

export const MonthCarousel = styled.div`
  display: flex;
  left: -100%;
  position: relative;
  width: 300%;
  ${(props) =>
    props.showMonth &&
    `
    transition: left 500ms linear;
    ${props.showMonth === 'next' && 'left: -200%;'}
    ${props.showMonth === 'prev' && 'left: 0%;'}
  `};
`

export const DaysContainer = styled.div`
  background-color: ${tokens.color_white};
  padding: 5px 0;
  text-align: center;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 12px;
  width: 100%;
`
