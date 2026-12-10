import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const FirstLine = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
`

export const SegmentedControlsContainer = styled.div`
  display: flex;
  border-radius: 56px;
  background-color: ${tokens.color_gray_100};
  width: 100%;
  border: 1px solid ${tokens.color_gray_200};
  position: relative;
`

export const SegmentedControlsMobileContainer = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 30px;
  width: 100%;
  padding: 16px 4px 0 4px;
`

export const SegmentedControlsItemContainer = styled.div`
  padding: 8px 16px;
  background-color: ${({ selected }) => (selected ? `${tokens.color_blue_200}` : 'inherit')};
  display: flex;
  flex-direction: column;
  cursor: pointer;
  text-align: center;
  margin: 0 2px;
  max-width: ${(props) => (props.isStacked ? '199px' : '300px')};
  min-width: ${(props) => (props.responsiveWidth ? 'max-content' : props.isStacked ? '108px' : '200px')};
  border-radius: 56px;
  position: relative;
  transition: background-color 0.3s cubic-bezier(.4,0,.2,1) 0.003s;
  height: 100%;
  &:hover {
    background-color: ${({ selected }) => (selected ? `${tokens.color_blue_300}` : `${tokens.color_t_black_200}`)};
  }
`

export const SegmentedControlsMobileItemContainer = styled.div`
  padding: 8px 16px;
  background-color: ${({ selected }) => (selected ? `${tokens.color_blue_200}` : `${tokens.color_white}`)};
  display: flex;
  cursor: pointer;
  align-items: center;
  border-radius: 56px;
  gap: 10px;
  margin-bottom: 16px;
  border: ${(props) => (props.isListItem ? 'none' : `1px solid ${tokens.color_gray_200}`)}; 
  &:hover {
    background-color: ${({ selected }) => (selected ? `${tokens.color_blue_300}` : `${tokens.color_t_black_200}`)};
  }
`

export const Label = styled.div`
  margin-left: ${(props) => (props.size === 'xs' ? '' : '8px')};
  font-family: ${typography.type.motiva_medium};
  font-size: 16px;
  line-height: 20px;
  text-align: ${(props) => (props.size === 'xs' ? 'left' : 'center')};
`

export const SubLabel = styled.div`
  font-family: ${typography.type.motiva};
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  text-align: ${(props) => (props.size === 'xs' ? 'left' : 'center')};
  color:${tokens.color_gray_600};
`

export const HeaderWrapper = styled.div`
  padding: 10px 14px;
  background: ${tokens.color_white};
  color: ${tokens.color_black};
  border-top-left-radius: 14px;
  border-top-right-radius: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const TextContainer = styled.div`
  ${(props) => props.isStacked && `
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;

    svg {
      display: block;
    }
  `}
`

export const SlidingHighlight = styled.div`
  position: absolute;
  top: 0;
  height: 100%;
  background: ${tokens.color_blue_200};
  border-radius: 56px;
  transition: left 0.3s cubic-bezier(.4,0,.2,1), width 0.3s cubic-bezier(.4,0,.2,1);
  z-index: 0;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  pointer-events: none;
`

export const SegmentedControlsItemWrapper = styled.div`
  display: inline-block;
  width: 100%;
`
