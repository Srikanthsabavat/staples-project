/* eslint-disable prefer-const */
/* eslint-disable no-unreachable */
import styled from 'styled-components'
import { BREAKPOINTS } from '../../utility/helpers'

const calculateWidth = (span, noMargin) =>
  span ? `calc(${(span / 12) * 100}%${noMargin ? '' : ' - 12px'})` : `calc(100%${noMargin ? '' : ' - 12px'})`

export const StyledRow = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: ${(props) => props.justifyContent};
  ${(props) => (props.customCSS ? props.customCSS : '')}
`

export const StyledColumn = styled.div`
  margin: ${(props) => (props.noMargin ? '0' : '6px')};
  flex-grow: 0;
  flex-shrink: 0;
  flex-basis: ${(props) =>
    calculateWidth(props.spanLG || props.spanMD || props.spanSM || props.spanXS || props.span, props.noMargin)};
  max-width: ${(props) =>
    calculateWidth(props.spanLG || props.spanMD || props.spanSM || props.spanXS || props.span, props.noMargin)};

  @media all and (max-width: ${BREAKPOINTS.lg}px) {
    flex-grow: 0;
    flex-shrink: 0;
    flex-basis: ${(props) =>
    calculateWidth(props.spanLG || props.spanMD || props.spanSM || props.spanXS || props.span, props.noMargin)};
    max-width: ${(props) =>
    calculateWidth(props.spanLG || props.spanMD || props.spanSM || props.spanXS || props.span, props.noMargin)};
  }

  @media all and (max-width: ${BREAKPOINTS.md}px) {
    flex-grow: 0;
    flex-shrink: 0;
    flex-basis: ${(props) =>
    calculateWidth(props.spanMD || props.spanSM || props.spanXS || props.span, props.noMargin)};
    max-width: ${(props) => calculateWidth(props.spanMD || props.spanSM || props.spanXS || props.span, props.noMargin)};
  }

  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    flex-grow: 0;
    flex-shrink: 0;
    flex-basis: ${(props) => calculateWidth(props.spanSM || props.spanXS || props.span, props.noMargin)};
    max-width: ${(props) => calculateWidth(props.spanSM || props.spanXS || props.span, props.noMargin)};
  }

  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    flex-grow: 0;
    flex-shrink: 0;
    flex-basis: ${(props) => calculateWidth(props.spanXS || props.span, props.noMargin)};
    max-width: ${(props) => calculateWidth(props.spanXS || props.span, props.noMargin)};
  }

  ${(props) => (props.customCSS ? props.customCSS : '')}
`

const responsivePadding = (noMargin) => {
  return noMargin
    ? '0'
    : {
      lg: '0 18px',
      md: '0 20px',
      sm: '0 8px',
      xs: '0 10px',
    }
}

export const StyledContainer = styled.div`
  max-width: 1440px;
  width: 100%;
  margin: ${(props) => (props.noMargin ? '0 auto' : '12px auto')};
  padding: ${(props) => responsivePadding(props.noMargin).lg};

  @media all and (max-width: ${BREAKPOINTS.md}px) {
    padding: ${(props) => responsivePadding(props.noMargin).md};
  }

  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    padding: ${(props) => responsivePadding(props.noMargin).sm};
  }

  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    padding: ${(props) => responsivePadding(props.noMargin).xs};
  }

  ${(props) => (props.customCSS ? props.customCSS : '')}
`
