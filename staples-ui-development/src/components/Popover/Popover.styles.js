import styled from 'styled-components'
import { typography } from '../../styles/fonts'

export const PopoverBox = styled.div`
  background-color: ${(props) => props.backgroundColor || '#fff'};
  border-radius: 3px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.15);
  font-family: ${(props) =>
    props === 'float' ? typography.type.motiva_light : typography.type.motiva};
  font-size: ${(props) =>
    props.behavior === 'float'
      ? typography.size.sm
      : typography.size.lg};
  color: ${(props) => props.textColor || '#000'};
  padding: ${(props) => props.hasCloseButton ? '9px 44px 9px 9px' : '9px'};
  position: relative;
  ${(props) => props.maxWidth != null
    ? `max-width: ${Number(props.maxWidth) + (props.hasCloseButton ? 35 : 0)}px;`
    : ''}
  ${(props) => props.minWidth != null ? `min-width: ${props.minWidth}px;` : ''}
  ${(props) => props.transitionStyles || ''}
  ${(props) => props.customCSS || ''}
`

export const PopoverCloseButton = styled.button.attrs({
  type: 'button',
})`
  align-items: center;
  background: transparent;
  border: 0;
  cursor: pointer;
  display: flex;
  height: 32px;
  justify-content: center;
  padding: 0;
  position: absolute;
  right: 4px;
  top: 4px;
  width: 32px;

  &:focus-visible {
    outline: 1px dashed currentColor;
    outline-offset: 1px;
  }
`

