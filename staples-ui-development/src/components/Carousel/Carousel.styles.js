// DEPRECATED

import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const Container = styled.div`
  margin: 0 auto;
  max-width: 100%;
  width: 100%;
`

export const CarouselWrapper = styled.div`
  align-items: center;
  display: flex;
  justify-content: center;
  position: relative;
  width: 100%;
  overflow: hidden;
  flex-direction: column;
`

export const BackgroundWrapper = styled.div`
  width: 100%;
  overflow: hidden;
  ${props => props.backgroundColor ?
  ` padding: 12px;
    background-color: ${tokens[props.backgroundColor]};
    border-radius: 16px;
  `:''}
`

export const CarouselTrackContainer = styled.div`
  width: 100%;
  position: relative;
  height: 100%;
  overflow: hidden;
`

export const CarouselTrack = styled.div`
  display: flex;
  position: relative;
  height: 100%;
  transition: transform 0.25s;
  ${(props) =>
    props.alignCenter && {
      margin: '0 auto',
    }}
`

export const CarouselSlideItems = styled.div`
  position: relative;
  transition: all 0.3s;
  width: inherit;
`

export const CarouseInnerWrapper = styled.div`
  display: flex;
  align-items: center;
`

/* Styled component for story and test cases */
export const CarouselSlideCard = styled.div`
  display: flex;
  height: 100%;
  overflow: hidden;
  position: relative;
  flex-direction: column;
  border: 2px solid ${tokens.color_gray_200};
  height: 200px;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  background: white;
`

export const ProductSlideCard = styled.div`
  display: flex;
  overflow: hidden;
  position: relative;
  flex-direction: column;
  border: 1px solid ${tokens.color_gray_200};
  padding: 5px;
  margin: 5px;
  background: white;
  border-radius: 16px;
`

export const CardTitle = styled.h5`
  margin: 15px 0 10px;
  font-size: 20px;
  text-transform: capitalize;
`

export const CardText = styled.p`
  margin-top: 0;
  margin-bottom: 1rem;
`

export const CardButton = styled.div`
  margin: 0 0 10px;
  display: inline-flex;
`
export const CarouselTrackItem = styled.div`
  &:focus-visible {
    outline: none;
    border: 1px dashed #000;
  }
`
