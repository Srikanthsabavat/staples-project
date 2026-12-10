import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const Container = styled.ul`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0;
  padding: 0;
  ${props => props.customCSS}
`
export const Selector = styled.li`
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  height: 36px;
  width: 36px;
  :hover {
    border: 1px solid ${tokens.color_blue_500};
  }
`

export const IconSelector = styled(Selector)`
  border-radius: 4px;
  border: 1px solid ${tokens.color_gray_200};
  ${props => props.isSelected && `border: 2px solid ${tokens.color_blue_500};`}
`

export const ColorSelector = styled(Selector)`
  border-radius: 50%;
  ::after {
    content: '';
    border-radius: 50%;
    display: flex;
    width: 28px;
    height: 28px;
    background-color: ${props => props.color};
  }
  ${props => props.isSelected && `border: 2px solid ${tokens.color_blue_500};`}
`

