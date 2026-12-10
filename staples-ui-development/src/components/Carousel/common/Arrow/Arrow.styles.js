import styled from 'styled-components'
import { tokens } from '../../../../styles/tokens'

export const CarouselControl = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  background-color: ${tokens.color_white};
  border: 1px solid ${tokens.color_gray_200};

  height: ${(p) => (p.size === 'sm' ? '30px' : p.size === 'md' ? '32px' : '44px')};
  width:  ${(p) => (p.size === 'sm' ? '30px' : p.size === 'md' ? '32px' : '44px')};

  /* Treat '' and null/undefined as “not provided”; append px for numbers */
  top: ${(p) => {
    const v = p.top
    const val = (v === '' || v == null) ? 0 : v
    return typeof val === 'number' ? `${val}px` : val
  }};
  bottom: ${(p) => {
    const v = p.bottom
    const val = (v === '' || v == null) ? 'auto' : v
    return typeof val === 'number' ? `${val}px` : val
  }};
  left: ${(p) => {
    const v = p.left
    const val = (v === '' || v == null) ? 'auto' : v
    return typeof val === 'number' ? `${val}px` : val
  }};
  right: ${(p) => {
    const v = p.right
    const val = (v === '' || v == null) ? 'auto' : v
    return typeof val === 'number' ? `${val}px` : val
  }};

  transform: translateY(-50%);
  z-index: 9;
  box-shadow: 0 4px 16px 0 rgb(0 0 0 / 15%);
  ${(p) => (p.customCSS ? p.customCSS : '')}
`
