import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

export const BreadBoxWrapper = styled.div`
  display: flex;
  align-items: center;
  overflow-y: hidden;
  padding-bottom: 12px;
  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    flex-wrap: nowrap;
  }
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const BreadBoxContent = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border-radius: 14px;
  border: 0;
  padding: 3px 4px;
  margin: 0;
  &:first-child {
    padding: 3px 4px 3px 8px;
  }
  &:last-child {
    padding: 3px 8px 3px 4px;
  }
  &:focus {
    outline-offset: -1px;
  }
`

export const Text = styled.div`
  font-family: ${typography.type.motiva_light};
  font-size: 14px;
  text-align: center;
  margin-right: 4px;
  white-space: nowrap;
  color: ${(props) => (props.color === 'blue' ? tokens.color_blue_500 : tokens.color_gray_600)};
`
export const TextType = styled.div`
  font-family: ${typography.type.motiva_medium};
  text-transform: capitalize;
  font-size: 12px;
  white-space: nowrap;
  color: ${tokens.color_gray_600};
  margin: 0 2px 0 8px;
`

export const ClearAllText = styled.button`
  font-family: ${typography.type.motiva};
  font-size: 14px;
  color: ${tokens.color_blue_500};
  text-decoration: none;
  border: 0;
  background: none;
  white-space: nowrap;
`
export const IconWrapper = styled.div`
  background: ${tokens.color_blue_100};
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
`
export const BreadBoxPill = styled.div`
  display: ${(props) => (props.length === 0 ? 'none' : 'flex')};
  align-items: center;
  border: 1px solid #bcbcbe;
  border-radius: 30px;
  margin: 0 4px;
  &:hover {
    background: ${tokens.color_blue_100};
    border: 1px solid ${tokens.color_blue_500};
  }
`
