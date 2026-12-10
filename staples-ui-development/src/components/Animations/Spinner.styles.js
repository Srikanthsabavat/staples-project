import styled, { css } from 'styled-components'
import lgLoader from '../../assets/lg.gif'
import smLoader from '../../assets/sm.gif'
import xsLoader from '../../assets/xs.gif'
import { spin } from '../../styles/animation'
import { colors } from '../../styles/colors'
import { tokens } from '../../styles/tokens'

const getSpinnerColor = (props) => {
  const requestedColor = props.color
  const themeColor = props.theme?.components?.spinner?.brandcolor

  if (!requestedColor || requestedColor === 'brand' || requestedColor === 'brand_primary') {
    return themeColor || tokens.background_brand
  }

  return tokens[requestedColor] || colors[requestedColor] || themeColor || tokens.background_brand
}

export const SpinnerWrapper = styled.div`
  width: ${(props) => (props.size === 'xs' ? '21px' : props.size === 'sm' ? '48px' : '80px')};
  height: ${(props) => (props.size === 'xs' ? '21px' : props.size === 'sm' ? '48px' : '80px')};
  ${(props) => (props.size !== 'xs' ?
    `box-shadow: 0 0 6px rgba(155, 155, 155, 0.7);
    border-radius: 100%;`
  :'')}
  margin: 5px auto;
  position: relative;
  background-color: ${tokens.background_primary};
  display: flex;
  align-items: center;
  justify-content: center;
  ${props => props.customCSS ? props.customCSS : ''};
`

export const ThemedSpinner = styled.div`
  width: ${(props) => (props.size === 'xs' ? '18px' : props.size === 'sm' ? '24px' : '40px')};
  ${(props) =>
    props.theme.name === 'default' ? `
    height: ${props.size === 'xs' ? '12px' : props.size === 'sm' ? '16px' : '28px'};
    background-image: url(${props.size === 'xs' ? xsLoader : props.size === 'sm' ? smLoader : lgLoader});
    background-repeat: no-repeat;
    background-size: contain;`
      : css`
          animation: ${spin} 1s linear 0s infinite reverse;
          background-color: ${getSpinnerColor};
          height: ${props.size === 'xs' ? '20px' : props.size === 'sm' ? '24px' : '40px'};
          border-radius: 50%;
          background: conic-gradient(
            ${tokens.background_primary} 30%,
            ${getSpinnerColor}
          );
          position: relative;
          &:after {
            content: '';
            height: 80%;
            width: 80%;
            border-radius: 50%;
            background: ${tokens.background_primary};
            left: 10%;
            top: 10%;
            position: absolute;
          }
          &:before {
            content: '';
            border-radius: 50%;
            background: ${getSpinnerColor};
            height: 10%;
            width: 10%;
            top: 0;
            left: 45%;
            position: absolute;
          }
        `}
`
