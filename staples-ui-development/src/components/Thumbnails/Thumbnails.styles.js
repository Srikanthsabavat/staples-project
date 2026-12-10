import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const ThumbnailContainer = styled.div`
  padding: 6px;
  display: grid;
  column-gap: 12px;
  row-gap: 12px;
  justify-content: start;
  align-content: start;
  ${props => props.orientation === 'landscape' ?
  `grid-template-columns: repeat(${Math.ceil(props.num/props.layers)}, ${props.thumbWidth}px);
  grid-template-rows: repeat(${props.layers}, ${props.thumbHeight}px);` :
  `grid-template-rows: repeat(${Math.ceil(props.num/props.layers)}, ${props.thumbHeight}px);
  grid-template-columns: repeat(${props.layers}, ${props.thumbWidth}px);`}
  overflow: scroll;
  ${props => props.customCSS}
`

export const Thumb = styled.div`
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid ${tokens.color_blue_500};
    outline-offset: 2px;
  }
  img {
    height: ${props => props.thumbHeight}px;
    width: ${props => props.thumbWidth}px;
    border-bottom: ${props => props.active ? '3px #086dd2 solid' : '3px transparent solid'};
  }
`
