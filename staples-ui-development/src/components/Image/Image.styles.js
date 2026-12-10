import styled from 'styled-components'

export const Img = styled.img`
  display: block;
  width: ${props => props.width || '100%'};
  height: ${props => props.height|| 'auto'};
  transition: opacity 0.2s;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`