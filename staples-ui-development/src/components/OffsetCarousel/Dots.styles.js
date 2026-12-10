import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const CarouselDots = styled.div`
  justify-content: center;
  width: 100%;
  margin: 10px auto 0px;
  display: flex;
  ${props => props.customCSS};
`

export const CarouselDotsButton = styled.div`
  background: ${props => props.isActive ? tokens.color_gray_600 : tokens.color_gray_200};
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  height: 16px;
  margin: 0;
  outline: none;
  width: 16px;
  transform: scale(0.5);
`