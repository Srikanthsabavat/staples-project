import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const StyledOptionLabel = styled.div`
  display: block;
  font-size: 14px;
  color: ${tokens.color_black};
  padding: 0 0 8px 10px;
`

export const StyledOptionPicker = styled.ul`
  display: inline-flex;
  flex-wrap: wrap;
  flex-direction: ${(props) => (props.variant === 'horizontal' ? 'row' : 'column')};
  && {
    list-style-type: none;
    padding: 0;
    ${(props) => (props.customCSS ? props.customCSS : '')};
  }
`

export const StyledOptionsListItem = styled.li`
  list-style-type: none;
  line-height: 20px;
  margin: 4px;
  border-radius: 8px;
  border:  ${(props) => (props.type === 'disabled' ? `1px solid ${tokens.color_gray_200}` : '')};
  padding: ${(props) => (props.type === 'disabled' ? '4px' : '0 !important')};
  &::before {
    display: none;
  }
`

export const StyledOptionsListLabel = styled.div`
  border-radius: 8px;
  cursor: pointer;
  font-family: ${typography.motiva_light};
  font-size: 14px;
  margin-bottom: 0;
  display: flex;
  align-items: ${(props) => props.alignItem};
  padding: ${(props) => (props.size === 'md' ? '6px 8px' : '16px')};
  height: 100%;
  &.unavailable-strike {
    border: 1px solid ${tokens.color_gray_400};
    color: ${tokens.color_gray_500};
    position: relative;
    margin: 1px;
    &:hover {
      border: 2px solid ${tokens.color_blue_500};
      margin: 0;
    }
  }
  &.unavailable-strike-selected {
    border: 2px solid ${tokens.color_red_600};
    color: ${tokens.color_gray_500};
    position: relative;
  }
  &.selected {
    border: 2px solid ${tokens.color_blue_500};
  }
  &.error {
    border: 1px solid ${tokens.color_red_600};
    margin: 1px;
    position: relative;
    &.selected {
      border: 2px solid ${tokens.color_red_600};
      margin: 0;
    }
  }
  &.unavailable {
    color: ${tokens.color_gray_400};
    border: 1px solid ${tokens.color_gray_400};
    background: ${tokens.color_gray_200};
    &.selected {
      border: 2px solid ${tokens.color_blue_500};
    }
  }
  &.disabled {
    color: ${tokens.color_gray_400};
    background: ${tokens.color_gray_100};
    pointer-events: none;
    cursor: auto;
    padding: ${(props) => (props.size === 'md' ? '6px 8px' : '12px')};
  }
  &.deselected {
    border: 1px solid ${tokens.color_gray_400};
    box-sizing: border-box;
    margin: 1px;
    &:hover {
      border: 1px solid ${tokens.color_blue_500};
    }
  }
`

export const UnavailableStrikeStyles = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  background: ${(props) =>
    props.size === 'md'
      ? `linear-gradient(-13deg, transparent 48.5%, ${tokens.color_gray_400} 50%, transparent 51.5%)`
      : `linear-gradient(-12deg, transparent 48.5%, ${tokens.color_gray_400} 50%, transparent 51.5%)`};
  `

export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`
