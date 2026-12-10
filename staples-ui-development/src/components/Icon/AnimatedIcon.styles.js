import styled, { keyframes, css } from 'styled-components'

export const AnimatedWrapper = styled.div`
  display: inline-block;
  position: relative;
  animation: ${(props) => !props.disabled ? animation(props.animation) : 'none'};
`

const animation = (animationType) => {
  switch (animationType) {
    case 'shake':
      return css`${shake} 1s ease-in-out infinite`
    case 'bounce':
      return css`${bounce} 1s ease-in-out infinite`
    case 'pulse':
      return css`${pulse} 1s ease-in-out infinite`
    case 'spin':
      return css`${spin} 1s ease-in-out infinite`
    default:
      return css`none`
  }
}

const shake = keyframes`
  0% { transform: rotate(0); }
  25% { transform: rotate(-10deg); }
  50% { transform: rotate(10deg); }
  75% { transform: rotate(-10deg); }
  100% { transform: rotate(0); }
`

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  25% { transform: translateY(-4px); }
  50% { transform: translateY(2px); }
  75% { transform: translateY(-1px); }
`

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
`

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`


