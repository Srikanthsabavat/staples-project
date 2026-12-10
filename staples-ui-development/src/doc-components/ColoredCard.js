import styled from 'styled-components'
import { tokens } from '../styles/tokens'

const colorList = [
  tokens.color_green_200,
  tokens.color_pink_200,
  tokens.color_orange_200,
  tokens.color_pink_200,
  tokens.color_teal_200,
  tokens.color_yellow_200,
  tokens.color_teal_200,
  tokens.color_green_200,
  tokens.color_navy_200,
  tokens.color_navy_200,
  tokens.color_blue_100,
]

export const ColoredCard = styled.div`
  min-height: 100px;
  width: 100%;
  background-color: ${props => colorList[props.color]};
  font-size: 1.3em;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
`