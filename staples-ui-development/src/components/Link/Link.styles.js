import styled from 'styled-components'
import { colors } from '../../styles/colors'
import { tokens } from '../../styles/tokens'

export const StyledLink = styled.div`
  display: inline-block;
  ${(props) => !props.disabled ? 'cursor: pointer;' : ''}
  letter-spacing: 0;
  margin: 0 6px;
  ${(props) => props.disabled ? `color: ${tokens.color_gray_500};` : ''}
  font-size: ${(props) => (props.size === 'sm' ? '12px' : props.size === 'md' ? '14px' : '16px')};
  line-height: ${(props) => (props.size === 'sm' ? '18px' : props.size === 'md' ? '20px' : '24px')};
  a,
  a:link,
  a:visited,
  a:active {
    color: ${(props) => tokens[props.color] || colors[props.color]};
    text-decoration: ${({ underline }) => underline ? 'underline' : 'none'};

    &:hover {
      color: ${(props) => tokens[props.color] || colors[props.color]};
      text-decoration: ${({ underline }) => underline ? 'none' : 'underline'};
    }
  }
  a:focus {
    outline: 1px dashed ${tokens.color_black};
  }
  a:focus:not(:focus-visible) {
    outline: 1px dashed ${tokens.color_black};
  }
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
