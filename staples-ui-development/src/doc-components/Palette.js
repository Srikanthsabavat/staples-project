import React from 'react'
import styled from 'styled-components'
import { colors, textColorByBackground } from '../styles/colors'
import { typography } from '../styles/fonts'

const StyledPalette = styled.div`
  display: flex;
  flex-flow: wrap;
  flex-direction: ${props => props.dir === 'vertical' ? 'column' : 'row'};
  margin-right: ${props => props.dir === 'vertical' ? '29px' : '0'};
  text-align: center;
`

const ColorLabel = styled.div`
  font-family: ${typography.type.motiva_medium};
`
const ColorHex = styled.div`
  font-family: ${typography.type.motiva};
`

const getBrandColor = (theme, colorName, text) => {
  let finalColor = ''
  if (text) {
    if (colorName === 'brand') finalColor = textColorByBackground[theme.components?.colorName]
    else if (colorName === 'brand_text') finalColor = textColorByBackground[textColorByBackground[theme.components?.colorName]]
    else finalColor = textColorByBackground[colorName]
  } else {
    if (colorName === 'brand') finalColor = theme.components?.color
    else if (colorName === 'brand_text') finalColor = textColorByBackground[theme.components?.colorName]
    else finalColor = colors[colorName]
  }
  return finalColor
}

const ColorBox = styled.div`
  background-color: ${props => getBrandColor(props.theme, props.color, false)};
  color: ${props => getBrandColor(props.theme, props.color, true)};
  min-width: 156px;
  margin: ${props => props.dir === 'vertical' ? '0' : '10px 0 0 0'};
  height: 100px;
  align-items: center;
  justify-content: center;
  display: flex;
  flex-direction: column;
`

const PaletteLabel = styled.div`
  font-family: ${typography.type.motiva_medium};
  text-align: center;
  padding:  5px 0;
  font-size: 1.5em;
  margin: ${props => props.dir === 'vertical' ? '20px 29px 0 0' : '20px 0 0 0'};
`

const PaletteContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin: ${props => props.dir === 'vertical' ? '0 10px 0 0' : '10px 0 0 0'};
`

export const Palette = ({
  colorArr,
  paletteName,
  dir,
}) => {
  return (
    <PaletteContainer dir={dir}>
      <PaletteLabel dir={dir}>{paletteName}</PaletteLabel>
      <StyledPalette dir={dir}>
        {
          colorArr.map((color, index) => (
            <ColorBox
              key={index}
              color={color}
              dir={dir}
            >
              <ColorLabel>{color}</ColorLabel>
              <ColorHex>{colors[color]}</ColorHex>
            </ColorBox>
          ))
        }
      </StyledPalette>
    </PaletteContainer>
  )
}
