import styled from 'styled-components'

export const StyledFlexContainer = styled.div`
  display: flex;
  width: 100%;
  align-items: ${props => props.vertical};
  justify-content: ${props => props.horizontal};
`