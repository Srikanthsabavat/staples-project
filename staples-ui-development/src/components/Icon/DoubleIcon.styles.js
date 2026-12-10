import styled from 'styled-components'

export const Double = styled.div`
  height: ${(props) => props.size}px;
  width: ${(props) => props.size}px;
  top: 0;
  left: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  > svg, div {
    position: absolute;
    opacity: ${(props) => (props.disabled ? 0.25 : 1)};
  }
  ${(props) => props.customCSS}
`
