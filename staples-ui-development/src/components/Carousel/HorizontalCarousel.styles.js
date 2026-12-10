import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

const variantMaxWidth = (breakpoint) => {
  switch (breakpoint) {
    case 'xl':
      return '936px'
    case 'lg':
      return '520px'
    case 'md':
      return '420px'
    default:
      return '320px'
  }
}

export const Wrapper = styled.div`
 display: flex;
 flex-direction: column;
`

export const Container = styled.div`
  display: flex;
  width: 100%;
  height: 90px;
  flex-direction: row;
  align-items: center;
  position: relative;
  ${({ breakpoint }) => breakpoint ==='sm' && `
    height: auto;
    flex-direction: column;
`}`

export const Window = styled.div`
     height: 100px;
    width: ${({ breakpoint }) => variantMaxWidth(breakpoint)};
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
    ${({ alignCenter }) => alignCenter && `
      justify-content: center;
      align-items: center;
 `}`
 
export const Thumbnails = styled.div`
 transition: margin 0.5s ease-in-out;
  position: absolute;
  margin-top: 0;
  display: flex;
`
export const Thumb = styled.div`
    height: 88px;
    min-width: 88px;
    width: 88px;
    margin: 6px 8px;
    border-radius: 0;
    display: flex;
    align-items: center;
    position: relative;
    cursor: pointer;
  
    ${({ clickTypeEvent }) => clickTypeEvent && `
      &:focus{
         outline:none;
    }
 `} 
    ${({ selectedImage }) => selectedImage && `
    &::after {
    position: absolute;
    content: '';
    left: 0;
    right: 0;
    width: 100%;
    height: 3px;
    background: ${tokens.color_blue_500};
    bottom: -6px;
  }
 `}

  div {
  border-radius: 3px;
}

img {
  height: 100%;
  transition: opacity 0.2s;
  width: 100%;
  border-radius: 3px;
}`

export const ArrowSize = styled.div`
height: 48px;
width: 48px;
@media (max-width: 768px) {
  display: none;
}
`