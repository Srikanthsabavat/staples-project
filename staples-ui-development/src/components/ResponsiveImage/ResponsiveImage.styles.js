import styled from 'styled-components'

export const ResponsiveImageWrapper = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
  img {
    display: block;
    width: 100%;
    height: auto;
    transition: opacity 0.2s;
  }
  ${props => props.customCSS ? props.customCSS : ''};
`
