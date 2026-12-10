import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const PresetsList = styled.div`
  background-color: ${tokens.color_white};
  box-shadow: 0 4px 16px 0 ${tokens.color_t_black_200};
  margin-top: ${(props) => (props.open ? '50px' : '0')};
  opacity: ${(props) => (props.open ? 1 : 0)};
  position: absolute;
  z-index: 2;
  transition: all 150ms linear;
  ${(props) =>
    props.open
      ? `${PresetsButton} {
      height: 40px;
      transition: height 100ms linear;
    }`
      : `${PresetsButton} {
        height: 0;
        transition: height 1500ms linear;
      }`}
`

export const PresetsButton = styled.div`
  border-radius: 8px;
  border: 1px solid ${tokens.color_gray_400};
  cursor: pointer;
  font-size: ${typography.size.md};
  margin: 0 16px 16px;
  padding: 6px 12px 6px 12px;
  text-align: center;

  &:hover {
    border: 1px solid ${tokens.color_blue_500};
    background: ${tokens.color_blue_100};
  }
  ${(props) =>
    (props.selected || props.highlight) &&
    `
    border: 1px solid ${tokens.color_blue_500};
    background: ${tokens.color_blue_100};
  `}

  &:first-of-type {
    margin-top: 11px;
    ${(props) => props.size === 'xs' && 'margin: 0;'}
  }
  ${(props) =>
    (props.size === 'sm' || props.size === 'xs') &&
    `
    &:hover {
      border: none;
      background: none;
    }
    border: none;
    border-radius: 0;
    font-size: ${typography.size.md};
    margin: 0;
    padding: 6px 30px;
    text-align: left;
    z-index: 3;
    span {
      margin-right: 7px;
    }
    svg {
      display: inline-flex;
      vertical-align: middle;
    }
  `}

  ${(props) =>
    props.size === 'xs' &&
    `
    padding: 6px 0;
  `}

  ${PresetsList} & {
    font-size: ${typography.size.md};
    line-height: 40px;
    margin: 0;
    padding: 0 30px 0 30px;
    width: initial;
    &:focus {
      outline: none;
    }
    &:hover {
      background: ${tokens.color_blue_100};
    }
  }
`

export const IconContainer = styled.span`
  display: inline-block;
  left: 5px;
  position: absolute;
`

export const PresetsContainer = styled.div`
  border-right: 1px solid ${tokens.color_gray_100};
  display: flex;
  flex-flow: column;
  margin-right: ${(props) => (props.size === 'sm' || props.size === 'xs' ? '0' : '16px')};
  grid-row-start: 1;
  grid-row-end: ${(props) => (props.size === 'sm' || props.size === 'xs' ? 1 : 4)};
  ${(props) =>
    (props.size === 'sm' || props.size === 'xs') &&
    `
    border: none;
    height: 60px;
    overflow: hidden;
  `}
  ${(props) =>
    props.size === 'xs' &&
    `
    grid-column-start: 1;
    grid-column-end: 4;
  `}
`
