import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

export const SuggestionWrapper = styled.div`
  position: relative;
  width: 100%;
  border: 1px solid ${tokens.color_gray_100};
  background-color: ${tokens.color_white};
`

export const SuggestionItemsWrapper = styled.div`
  
`

export const SuggestionItems = styled.div`
  background-color: ${(props) => (props.bgColor ? '#fafafa' : tokens.color_white)};
  padding: 2px 5px;
  border-top: 1px solid ${tokens.color_gray_100};
  padding-top: 7px;
  display: flex;
  width: 100%;
  align-items: center;
  min-height: 30px;
  gap: 5px;
  cursor: pointer;
  &:focus,
  &:hover {
    background: ${tokens.color_gray_100}
  };
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const SuggestionTextCont = styled.span`
  padding-left: 5px;
`
export const SuggestionMainText = styled.span`
  font-weight: bold;
`
export const SuggestionSubText = styled.span`
  font-size: 11px;
  padding-left: 5px;
`
