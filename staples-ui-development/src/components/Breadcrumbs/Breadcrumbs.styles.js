import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const BreadcrumbsContainer = styled.nav`
  display: flex;
  color: ${tokens.color_gray_600};
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const List = styled.ul`
  padding: 0;
  list-style-type: none;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  display: flex;
  align-items: center;
  width: 100%;
  li {
    display: inline-block;
    font-family: ${typography.type.motiva_light};
    font-size: 13px;
    line-height: 16px;
    color: ${tokens.color_black};
    a,
    a:link,
    a:visited,
    a:active {
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
    &:before {
      content: ''; //override for ele-ui
    }
  }
  & > li > div {
    margin: 0;
    font-family: ${typography.type.motiva_light};
    font-size: 13px;
    line-height: 16px;
  }
  margin: ${(props) =>
    props.breakpoint === 'xxs' || props.breakpoint === 'xs'
      ? '0 12px'
      : props.breakpoint === 'sm'
      ? '0 14px'
      : props.breakpoint === 'md'
      ? '0 26px'
      : '0 24px'};
`
export const StyledBackItem = styled.li`
  display: inline-flex;
  align-items: center;
  & > div {
    margin: 0;
    font-size: 13px;
    line-height: 16px;
  }
`
export const StyledMoreItem = styled.li`
  display: inline-flex;
  align-items: center;
  & > div {
    margin: 0;
    font-size: 13px;
    line-height: 16px;
  }
`
export const StyledPipe = styled.span`
  padding: 0 12px;
  font-size: 12px;
  color: ${tokens.color_gray_400};
`
export const StyledDivider = styled.span`
  padding: 0 6px;
  font-family: ${typography.type.motiva_light};
  font-size: 13px;
  line-height: 16px;
  color: ${tokens.color_gray_400};
`
