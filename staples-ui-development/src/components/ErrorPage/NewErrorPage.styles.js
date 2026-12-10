import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const Container = styled.div`
  width: 100%;
  background-color: ${tokens.color_white};
  display: flex;
  gap: 32px;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 32px 40px 0;

  ${({ statusCode }) =>
    statusCode === 500 &&
    `
      align-items: center;
      justify-content: center;
    `}

  ${({ statusCode }) =>
    statusCode !== 500 &&
    `
      max-width: 1440px;
      margin: 0 auto;
    `}

  ${({ breakpoint }) =>
    ['xxs', 'xs', 'sm'].includes(breakpoint) &&
    `
      flex-direction: column;
      gap: 16px;
      padding: 24px 16px 0;
    `}
`

export const ImageWrapper = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  width: ${({ imageWidth }) => imageWidth}px;
  min-width: ${({ imageWidth }) => imageWidth}px;
  height: ${({ imageHeight }) => imageHeight}px;

  svg {
    width: ${({ imageWidth }) => imageWidth}px;
    height: ${({ imageHeight }) => imageHeight}px;
    display: block;
  }

  ${({ breakpoint }) =>
    ['xxs', 'xs', 'sm'].includes(breakpoint) &&
    `
      width: 80px;
      min-width: 80px;
      height: 80px;

      svg {
        width: 80px;
        height: 80px;
      }
    `}
`

export const ImageFallback = styled.div`
  width: ${({ imageWidth }) => imageWidth}px;
  min-width: ${({ imageWidth }) => imageWidth}px;
  height: ${({ imageHeight }) => imageHeight}px;
  flex-shrink: 0;

  ${({ breakpoint }) =>
    ['xxs', 'xs', 'sm'].includes(breakpoint) &&
    `
      width: 80px;
      min-width: 80px;
      height: 80px;
    `}
`

export const Content = styled.div`
  flex: 1;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-wrap: wrap;
`

export const LegacyStatusCode = styled.h4`
  font-size: 16px;
  margin: 0 0 -4px;
  color: ${tokens.color_black};
  font-family: Motiva, Helvetica, Arial, sans-serif;
`

export const MainText = styled.p`
  font-size: 36px;
  color: ${tokens.color_black};
  font-family: Motiva, Helvetica, Arial, sans-serif;
  font-weight: 700;
  line-height: 45px;
  margin-bottom: 8px;
  margin-top: 0;
`

export const SubText = styled.p`
  font-size: 16px;
  margin: 0;
  color: ${tokens.color_black};
  font-family: Motiva, Helvetica, Arial, sans-serif;
  font-weight: 500;
  letter-spacing: 0.12px;
  line-height: 20px;
  margin-bottom: 4px;

  span {
    margin-left: 3px;
    margin-right: 3px;
    color: ${tokens.ink_blue};
    cursor: pointer;
  }

  a {
    color: ${tokens.ink_blue};

    &:hover {
      text-decoration: none;
    }
  }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`