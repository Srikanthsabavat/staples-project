import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { badgeColors } from './inkColor'

const getFontSize = props => {
  if (props.size === 48) {
    return '18px'
  }
  if (props.size === 64) {
    return '24px'
  }
  return '14px'
}

export const BadgeModal = styled.div`
  position: relative;
  width: max-content;
  ${props => props.customCSS ? props.customCSS : ''};
`
export const BadgeText = styled.span`
  position: absolute;
  text-align: center;
  width: 100%;
  transform: translate(-50%, -50%);
  left: 50%;
  top: 56%;
  font-size: ${props => getFontSize(props)};
  color: ${props => tokens[badgeColors[props.color]]};
  font-family: ${typography.type.motiva_bold};
`

export const Highlight = styled.div`
  margin: 12px;
  display: inline-flex;
  align-items: center;
  flex-direction: ${props => props.direction === 'horizontal' ? 'row' : 'column'};
  justify-content: ${props => props.direction === 'horizontal' ? 'left' : 'normal'};
  ${props => props.customCSS ? props.customCSS : ''};
`

export const Title = styled.div`
  padding-left: ${props => props.direction === 'horizontal' ? '10px' : '0'};
  font-size: ${props => props.size === 'md' ? '16px' : '14px'};
  font-family: ${typography.type.motiva_bold};
`

export const TextAlign = styled.div`
  padding-left: ${props => props.direction === 'horizontal' ? '20px' : '0'};
  font-size: ${props => props.size === 'md' ? '14px' : '12px'};
`

export const TricolorContainer = styled.div`
  ${props => props.customCSS ? props.customCSS : ''};
`

export const Svg = styled.svg`
  vertical-align: middle;
`