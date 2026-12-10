import styled from 'styled-components'
import { typography } from '../../styles/fonts'

export const CarouselTitleContainer = styled.div`
  display: flex;
  margin: 12px 0;
  ${(props) => props.direction === 'row' ?
    `flex-direction: row; 
    align-items: baseline; 
    padding: 0 10px;` :
    `flex-direction: column; 
    align-items: ${props.align}; 
    padding: 10px 0;`
  };
  justify-content: ${props => props.align}; 

  > * {
  ${(props) => props.direction === 'row' ? 'margin: 0 12px;' : 'margin: 6px 0;'};
  }
  
  h2 {
    text-align: ${(props) => props.align};
    padding: 0;
    font-size: ${(props) => props.size === 'lg' ? 26 : 22}px;
    line-height: ${(props) => props.size === 'lg' ? 36 : 26}px;
    font-family: ${typography.type.motiva_medium};
  }

  div {
    text-align: ${(props) => props.align};
  }

  button {
    ${(props) => (props.direction === 'row' ?
      'align-self: baseline;' :
      `align-self: ${props.align === 'left' ?
      'start' :
      props.align === 'right' ? 'end' : props.align};`
    )}
    width: fit-content;    
  }

  ${(props) => props.customCSS}
`
