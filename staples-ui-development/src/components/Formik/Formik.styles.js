import styled from 'styled-components'

export const ButtonWrapper = styled.div`
  display: flex;
  flex-direction: row;
  & > * {
    margin: 5px;
  }
  ${(props) => (props.customCSS ? props.customCSS : '')}
`
