import styled from 'styled-components'

export const StarsContainer = styled.div`
  display: grid;
  display: -ms-flexbox;
  gap: 2px;
  grid-template-rows: 1fr;
  grid-template-columns: repeat(5, 1fr);
`

export const Square = styled.div`
  height: ${(props) => props.size}px;
  width: ${(props) => props.size}px;
  background: linear-gradient(
    to right,
    ${(props) =>
      `transparent 0%, transparent ${props.percent}%, ${props.emptyStarBgColor} ${props.percent}%, ${props.emptyStarBgColor} 100%`}
  );
`
