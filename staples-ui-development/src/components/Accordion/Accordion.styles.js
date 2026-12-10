import { useContext } from 'react'
import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { AccordionContext } from '../../utility/useCustomContext'

export const Container = styled.ul`
  list-style-type: none;
  margin-block-start: 0;
  margin-block-end: 0;
  margin-inline-start: 0;
  margin-inline-end: 0;
  padding-inline-start: 0;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
export const AccordionItemWrapper = styled.li`
  text-wrap: auto;
  width: 100%;
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  ${({ variant }) =>
    variant === 'gray'
      ? `background-color: ${tokens.background_subtle};
    border: 1px solid ${tokens.color_border_primary};
    border-radius: 7px;`
      : `background-color: ${tokens.background_primary};`}
      ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const AccordionHeading = styled.div`
  width: 100%;
`

export const AccordionHeader = styled.div`
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: start;
  cursor: pointer;
  border: none;
  background: none;
  width: 100%;
  z-index: 2;
  font-family: ${typography.type.motiva_medium};
  font-size: ${typography.size.lg};
  &:focus {
    outline: 1px dashed ${tokens.color_border_focus};
    outline-offset: -1px;
    z-index: 3;
  }
  &:hover {
    background-color: ${({ variant }) =>
      variant === 'gray' ? `${tokens.color_t_black_100}` : `${tokens.color_blue_100}`};
  }

  ${({ breakpoint }) =>
    (breakpoint === 'sm' ||
    breakpoint === 'xs') &&
      `
    padding: 12px 14px;
    font-size:${typography.size.md};
`}
 ${(props) => (props.customCSS ? props.customCSS : '')};
`
export const TitleWrapper= styled.div`
display: flex;
      justify-content: space-between;
      flex-direction: row;
      width: 100%;
`

export const Arrow = styled.div`
  padding: 0 8px;
  align-self: center;
  ${({ breakpoint }) =>
    (breakpoint === 'sm' ||
    breakpoint === 'xs') &&
      `
          svg {
          width: 10px;
          height: 10px;
        }
`}
`

export const AccordionBody = styled.div`
  transition: height 0.225s cubic-bezier(0.15, 0.5, 0.5, 1);
  ${props => props.maxHeight && 'overflow-y: auto;'}
  width: 100%;
  position: relative;
  max-height: ${() => useContext(AccordionContext).maxHeight
    ? `${useContext(AccordionContext).maxHeight}px`
    : 'auto'
    };
  ${({ open, childProp }) =>
    open ? (childProp === false ? 'height: 50vh' : 'min-height: auto') : 'height: 1px'};
  ${({ childProp }) =>
    childProp === false &&
    `
    background-color: ${tokens.background_subtle};
    display: flex;
    justify-content: center;
    align-items: center;`}
  &:focus {
    outline: none;
  }
`

export const TrimmedBorder = styled.div`
  width: calc(100% - 30px);
  border-bottom: 1px solid ${tokens.color_border_primary};
  margin: 0 auto;
`

export const AccordionContainer = styled.div`
  padding: 0 16px 16px 16px;
  ${({ childProp, maxWidth }) => childProp === true && `max-width: ${maxWidth};`}
  ${({ breakpoint }) =>
    (breakpoint === 'sm' ||
    breakpoint === 'xs') &&
    `
    max-width: 100%;
    font-size:${typography.size.sm};
    `}
  
  display: ${(props) => (props.open ? 'block': 'none')};
  ${(props) => (props.customCSS ? props.customCSS : '')};
  
`

export const LoadingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${tokens.background_subtle};
`
export const LoadingContainer = styled.div`
  padding: 16px;
  font-family: ${typography.type.motiva_light};
`
export const SubTitleWrapper = styled.div`
font-size:${typography.size.sm};
line-height: 16px;
font-family: ${typography.type.motiva_light};
color:${tokens.color_text_primary};
`
