import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const ErrorPageContainer = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  flex-direction: row-reverse;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;

  svg {
    height: 256px;
    width: 250px;
  }

  ${({ breakpoint }) =>
    ['sm', 'xs'].includes(breakpoint) &&
    `
  flex-direction: column;
    padding: 0;
    svg {
      height: 80px;
      width: 80px;
    }
  `}
`

export const ErrorContent = styled.div`
  h4 {
    font-size: 16px;
    margin: 0 0 -10px;

    ${({ breakpoint }) =>
      ['sm', 'xs'].includes(breakpoint) &&
      `
      font-size: 12px;
      margin: 0 0 -20px;
  `}
  }
  h3 {
    font-size: 32px;
    font-family: ${typography.type.motiva};
    color: $color_black;
    margin: 0;
    ${({ breakpoint }) =>
      ['sm', 'xs'].includes(breakpoint) &&
      `
    font-size: 20px;
    margin-top: 10px;
  `}
  }
  p {
    font-size: 16px;
    font-family: ${typography.type.motiva_light};
    max-width: 456px;
    width: 100%;
    margin: 10px 0 0;
     span {
      margin-left:3px;
      margin-right:3px;
      color:${tokens.ink_blue};
      cursor: pointer;
    }
    a {
      color:${tokens.ink_blue};
      &:hover {
        text-decoration: none;
      }
    }
  }
  ${({ breakpoint }) =>
    ['sm', 'xs'].includes(breakpoint) &&
    `
  display: flex;
    flex-direction: column;
    align-items: center;
`}
`
