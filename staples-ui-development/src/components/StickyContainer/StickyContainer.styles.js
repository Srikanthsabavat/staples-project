import styled from 'styled-components'
import { colors } from '../../styles/colors'
import { tokens } from '../../styles/tokens'

export const StyledContainer = styled.div`
  /** should work for three cases, stickToAbove is true, stickToBelow is true and both are true */
  ${(props) => {
    if (props.fixed) {
      if (props.stickToAbove && props.stickToBelow) {
        return props.direction === 'down' ? 'top: 0px;' : 'bottom: 0px;'
      } else if (props.stickToAbove) {
        return 'top: 0px;'
      } else if (props.stickToBelow) {
        return 'bottom: 0px;'
      }
    }
  }}
  position: ${(props) => (props.fixed ? 'fixed' : 'static')};
  width: 100%;
  left: 0px;
  padding: 12px;
  margin: 0;
  margin-top: ${(props) => (props.fixed && props.topMargin ? props.topMargin : 0)}px;
  margin-bottom: ${(props) => (props.fixed && props.bottomMargin ? props.bottomMargin : 0)}px;
  overflow: hidden;
  background-color: ${(props) => tokens[props.backgroundColor] || colors[props.backgroundColor]};
  z-index: 9999;
  ${(props) =>
    props.fixed &&
    props.boxShadow &&
    `
    box-shadow: 0 13px 21px -9px rgb(0 0 0 / 20%);
  `}
  ${(props) => (props.customCSS ? props.customCSS : '')}
`

export const Spacer = styled.div`
  position: static;
  height: ${(props) => (props.height ? `${props.height}px` : 'auto')};
  width: 100%;
`
