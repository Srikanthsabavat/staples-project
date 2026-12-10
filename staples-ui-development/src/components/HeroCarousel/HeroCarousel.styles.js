import styled from 'styled-components'
import { mixinBreakpoint } from '../../styles/spacing'
import { tokens } from '../../styles/tokens'
import { CarouselControl } from '../Carousel/common/Arrow/Arrow.styles'

export const HeroParent = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  flex-direction: row;
  ${(props) => (props.customCSS ? props.customCSS : '')};
  height: ${(props) => (props.height ? `${props.height}px` : 'auto')};
`

export const HeroViewport = styled.div`
  overflow: hidden;
  top: 0;
  outline: none;
  margin-right: 0;
  ${(props) => (props.size === 'sm' ? 'border-radius: 16px' : '')};
  .left,
  .right {
    ${mixinBreakpoint('sm', 'display: none;')}
  }
  .left [role='button'],
  .right [role='button'] {
    display: flex;
    position: absolute;
    top: calc(50% - 28px);
    z-index: 10;
    width: 44px;
    height: 44px;
    max-height: 52px;
    background: rgba(${tokens.color_white}, 0.6);
    text-align: center;
    border-radius: 22px;
    box-shadow: 0 4px 16px 0 rgba(${tokens.color_black}, 0.15);
    cursor: pointer;
    margin: 0 6px;
    align-items: center;
    justify-content: center;
  }

  .right [role='button'] {
    right: 0%;
  }

  .left {
    left: 0%;
  }

  .right {
    right: 0%;
  }

  ${CarouselControl} {
    opacity: 0.6;
  }
`

export const HeroContainer = styled.div`
  display: flex;
  flex-direction: row;
`

export const HeroContent = styled.div`
  width: 100%;
  border-radius: 16px;

  img {
    width: 100%;
    height: auto;
    pointer-events: none;
    user-select: none;
  }

  &:focus {
    outline-offset: ${(props) => (props.size === 'sm' ? '-1px' : '-5px')};
  }

  ${({ borderEle }) => (borderEle ? 'border: 1px dashed #000;' : '')}

  ${({ hideEle }) =>
    hideEle
      ? ` 
      a,
      button {
        display: none;
      }
    `
      : ''}
`

export const HeroControlsParent = styled.div`
  bottom: 5%;
  position: absolute;
  left: 0;
  right: 0;
  margin: 0 auto;
  width: fit-content;
  ${mixinBreakpoint(
    'sm',
    `
      display: flex;
      justify-content: center;
    `
  )}
`
export const HeroControls = styled.div`
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 35px;
  height: 20px;
`

export const HeroDots = styled.div`
  display: inline-block;
  width: 8px;
  height: 8px;
  margin: 10px 5px 0 5px;
  border-radius: 7px;
  background-color: ${tokens.color_white};
  color: ${tokens.color_white};
  transform: translate(-50%, -50%);
  cursor: pointer;
  &:focus {
    outline: 1px dashed ${tokens.color_white};
  }
  ${(props) => props.index === 0 && mixinBreakpoint('sm', 'margin: 10px 5px 0 14px;')}

  ${(props) =>
    props.active
      ? `
      width: 12px;
      height: 12px;
      border-radius: 14px;
      vertical-align: top;
      margin: 10px 0 0 4px;
      ${props.index === 0 && mixinBreakpoint('sm', 'margin: 10px 0 0 14px;')}
      `
      : ''}
`

export const PlayAction = styled.div`
  display: inline-block;
  margin: 4px 13px;
  vertical-align: top;
  width: 9px;
  height: 11px;
  ${mixinBreakpoint('sm', 'display: none;')}
  &:focus {
    outline: 1px dashed ${tokens.color_white};
  }
  & > svg {
    vertical-align: top;
  }
`

export const HeroDotTimer = styled.div`
  margin: -5px;
`
