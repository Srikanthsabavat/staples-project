import styled, { css } from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const StyledTabBorder = styled.div`
  background: ${(props) => (props.activeTab === props.index ? `${tokens.color_blue_500}` : 'transparent')};
  border-bottom: 0;
  border-radius: 4px 4px 0 0;
  height: 4px;
  position: ${(props) => (props.variant === 'vertical' ? 'relative' : 'absolute')};
  ${(props) => props.variant === 'horizontal' && 'bottom: 0px;'}

  transform: ${(props) =>
    props.activeTab === props.index
      ? 'scale3d(1, 1, 1)'
      : props.variant === 'vertical'
        ? 'scale3d(1, 0, 1)'
        : 'scale3d(0, 1, 1)'};
  transform-origin: 0 0;
  transition: transform 1s;
  width: 100%;
`

export const StyledTab = styled.div`
  align-items: center;
  cursor: ${(props) => (props.activeTab === props.index ? 'pointer' : props.disabled ? 'auto' : 'pointer')};
  display: flex;
  font-size: ${(props) => props.size === 'lg' ? 18 : 14}px;
  justify-content: center;
  line-height: 24px;
  padding: ${(props) =>
    props.size === 'lg' ? '0 20px' : '0 12px'};
  height: 100%;
  text-align: ${(props) => (props.variant === 'horizontal' ? 'center' : 'start')};
  width: ${(props) => (props.breakpoint === 'sm' || props.breakpoint === 'xs' ? '100%' : `${props.tabWidth}px`)};
  justify-content: ${(props) => (props.variant === 'horizontal' ? 'center' : 'start')};
  & > div:first-of-type {
    ${(props) =>
    props.variant === 'horizontal' &&
    `
    text-overflow: ellipsis;
    overflow: hidden;
    -webkit-line-clamp: 2;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    padding: 0.3rem 0;
    `}

    ${(props) =>
    props.variant === 'vertical' &&
    `display: inline;
text-overflow: ellipsis;
word-wrap: break-word;
overflow: hidden;
max-height: 4.6em;
line-height: 1.6em;`}
  }
  & > div {
    color: ${(props) =>
    props.activeTab === props.index
      ? `${tokens.color_black}`
      : props.disabled
        ? `${tokens.color_gray_300}`
        : `${tokens.color_gray_600}`};
  }
  ${({ breakpoint }) =>
    (breakpoint === 'md' || breakpoint === 'sm' || breakpoint === 'xs') &&
    `
    padding-right: 12px;
    font-size: 14px;
    & > div {
      white-space: normal;
    }
`}
  &:hover,
  &:focus {
    color: ${tokens.color_black};
    text-decoration: none;
    & + ${StyledTabBorder} {
      transform: scale3d(1, 1, 1);
      background: ${(props) =>
    props.activeTab === props.index ? `${tokens.color_blue_500}` : props.disabled ? 'none' : `${tokens.color_gray_200}`};
      border-bottom: 0;
    }
  }

  &:focus {
    outline-offset: -1px;
  }
`

export const StyledTabItem = styled.li`
  display: flex;
  min-height: ${(props) => props.size === 'lg' ? 48 : 32}px;
  max-height: ${(props) => (props.breakpoint === 'sm' || props.breakpoint === 'xs' ? 'inherit' : '72px')};
  flex-direction: column;
  width: ${(props) => (props.breakpoint === 'sm' || props.breakpoint === 'xs' ? 'inherit' : `${props.tabWidth}px`)};
  justify-content: space-between;
  ${(props) => props.variant === 'horizontal' && 'position: relative;'}

  ${(props) =>
    props.variant === 'vertical' &&
    css`
  flex-direction: row;
  & ${StyledTab} {
    ${({ breakpoint }) =>
      (breakpoint === 'md' || breakpoint === 'sm' || breakpoint === 'xs') &&
      `
    margin-right: 12px;
    font-size: 14px;
    `}
    font-size: 16px;
    padding: 12px 20px 12px 12px;
    margin-right: -4px;
    background: ${props.activeTab === props.index ? `${tokens.color_blue_100}` : 'transparent'};
  }
  & ${StyledTabBorder} {
  border-radius: 4px 0 0 4px;
  height: inherit;
  width: 4px;
  }
  `}
`

export const Container = styled.div`
  ${(props) =>
    props.variant === 'vertical' &&
    `
  display: flex;
  `}
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const StyledTabContainer = styled.div`
  cursor: ${(props) => (props.activeTab === props.index ? 'pointer' : props.disabled ? 'auto' : 'pointer')};
  border-bottom: ${(props) => (props.variant === 'vertical' ? 'none' : '1px solid')};
  border-right: ${(props) => (props.variant === 'vertical' ? '1px solid' : 'none')};
  border-color: ${tokens.color_gray_300};
  font-family: ${typography.type.motiva_medium};
`

export const StyledTabContentContainer = styled.section`
  width: 100%;
  margin-top: 10px;
  font-family: ${typography.type.motiva_light};
  > div:first-child {
    width: 100%;
  }
`

export const StyledTabContent = styled.div`
  display: ${(props) => props.isActive ? 'block' : 'none'};
`
