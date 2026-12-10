import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

export const StyledProgress = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin: 20px 0;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const StyledStep = styled.div`
  font-size: ${(props) => props.fontSize};
  display: flex;
  flex-direction: column;
  align-content: center;
  flex: 1 1 0;
  width: 100%;
  &:first-child {
    border-color: transparent;
    .segment:first-child {
      border-color: transparent;
    }
  }
  &:last-child {
    border-color: transparent;
    .segment:last-child {
      border-color: transparent;
    }
  }
`

export const StyledLine = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
`

export const StyledSegment = styled.div`
  border-bottom: ${(props) => {
    if (props.version === 1 && (props.type === 'complete')) {
      return `2px ${tokens.color_pink_700}`
    }
    if (props.type === 'completedIcon') {
      return `2px ${tokens.color_pink_700}`
    }
    return `2px ${tokens.color_gray_400}`
  }} solid;

  @media all and (max-width: ${BREAKPOINTS.sm}px) {
    border-bottom: ${(props) => {
      if (props.version === 1 && (props.type === 'complete')) {
        return `1px ${tokens.color_pink_700}`
      }
      if (props.type === 'completedIcon') {
        return `1px ${tokens.color_pink_700}`
      }
      return `1px ${tokens.color_gray_400}`
    }} solid;
  }
  width: 100%;
`

export const StyledDot = styled.div`
  width: 100%;
  height: 16px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: -9px;
  z-index: 1;
  position: relative;
  &:after {
    position: absolute;
    content: '';
    height: 16px;
    width: 16px;
    background: #fff;
    border-radius: 50%;
    z-index: -1;
    @media all and (max-width: ${BREAKPOINTS.sm}px) {
      height: 12px;
      width: 12px;
    }
  }
  > div {
    display: flex;
    align-items: center;
    justify-content: center;
    height: ${(props) => (props.type === 'selectedIcon' || props.type === 'targetIcon' || props.type === 'checkIcon'
      ? '16px' : '8px')
    };
    width: ${(props) => (props.type === 'selectedIcon' || props.type === 'targetIcon' || props.type === 'checkIcon'
      ? '16px' : '8px')
    };

    @media all and (max-width: ${BREAKPOINTS.sm}px) {
      height: ${(props) => (props.type === 'selectedIcon' || props.type === 'targetIcon' || props.type === 'checkIcon'
         ? '12px'
         : '5px'
      )};
      width: ${(props) => (props.type === 'selectedIcon' || props.type === 'targetIcon' || props.type === 'checkIcon'
         ? '12px'
         : '5px'
      )};
    }
    border-radius: 50%;
    background: ${(props) => {
      const currentStatusColor = props.currentStatusColor === 'blue'
        ? tokens.color_blue_500
        : props.currentStatusColor === 'orange'
          ? tokens.color_orange_400
          : tokens.color_pink_700

      if (props.type === 'baseIcon') return tokens.color_white
      if (props.type === 'targetIcon') return currentStatusColor
      if (props.type === 'checkIcon') return tokens.color_green_600
      if (props.type === 'selectedIcon') return currentStatusColor
      return tokens.color_pink_700
    }};
    ${(props) => props.type === 'baseIcon' && {
      border: `2px ${tokens.color_gray_400} solid`,
    }}
    span {
      aspect-ratio: 1;
      display: block;
      height: 12px;
      width: 12px;
      @media all and (max-width: ${BREAKPOINTS.sm}px) { 
        height: 8px;
        width: 8px;
      }
      background: ${(props) => {
        const currentStatusColor = props.currentStatusColor === 'blue'
          ? tokens.color_blue_500
          : props.currentStatusColor === 'orange'
            ? tokens.color_orange_400
            : tokens.color_pink_700

        if (props.type === 'targetIcon') return currentStatusColor
        if (props.type === 'checkIcon') return tokens.color_green_600
        if (props.type === 'selectedIcon') return currentStatusColor
        return tokens.color_pink_700
      }};
      border: 2px ${tokens.color_white} solid;
      border-radius: 50%;
    }
  }
`

export const StyledText = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  margin: 5px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${(props) => (props.type === 'label' ? tokens.color_text_subtle : tokens.color_black)};
  max-width: ${(props) => props.maxWidth}px;
  ${(props) =>
    props.type === 'selectedLabel' && {
      'font-family': `${typography.type.motiva_bold}`,
    }}
  :focus {
    outline-offset: 2px;
  }
`
