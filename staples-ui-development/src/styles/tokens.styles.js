import styled from 'styled-components'
import { typography } from '../styles/fonts'
import { tokens } from '../styles/tokens'

export const Bold = styled.span`
  font-weight: 600;
`
export const Text = styled.div`
  font-size: 14px;
  font-family: Motiva, Motiva, Helvetica, Arial, sans-serif;
`

export const Heading = styled.div`
  font-family: ${typography.type.motiva_medium};
  font-size: 18px;
  font-weight: 700;
`
export const SubHeading = styled.div`
  font-family: ${typography.type.motiva_medium};
  font-size: 16px;
  font-weight: 600;
`
export const Swatch = styled.span`
  height: ${(props) => props.size == 'lg' ? '18px' : '14px' };
  width: ${(props) => props.size == 'lg' ? '18px' : '14px' }; 
  background-color: ${(props) => props.color};
  border-radius: 50%;
  display: inline-block;
  margin-right: 4px;
  margin left: 2px;
`

export const ColorSwatchBadge = styled.div`
  border: 1px solid rgb(188, 188, 188);
  border-radius: 24px;
  color: ${(props) => props.white ? tokens.color_white : 'rgb(0, 0, 0)' };
  cursor: default;
  display: inline-flex;
  font-style: normal;
  letter-spacing: 0.05em;
  line-height: 1rem;
  margin: 0px;
  padding: 2px 8px 2px 4px;
  text-align: center;
  font-size: 14px;
  background-color: ${(props) => props.white ? tokens.color_black : 'rgba(0, 0, 0, 0.02)' };
  font-family: Motiva, Helvetica, Arial, sans-serif; 
  align-items: anchor-center;
`

export const TradeMark = styled.span`
  font-size : 16px;
  vertical-align : baseline;
  font-family: Motiva, Helvetica, Arial, sans-serif;
`
export const TokenBadge = styled.div`
  border: 1px solid rgb(188, 188, 188);
  border-radius: 20px;
  color: ${(props) => props.transparentWhite ? tokens.color_white : 'rgb(0, 0, 0)'};
  cursor: default;
  display: inline-flex;
  font-style: normal; 
  letter-spacing: 0.05em;
  line-height: 1rem;
  margin: 0px;
  padding: 2px 8px;
  text-align: center;
  font-size: 14px;
  background-color: ${(props) => props.transparentWhite ? tokens.color_t_white_100 : 'rgba(0, 0, 0, 0.02)'};
  font-family: Motiva, Helvetica, Arial, sans-serif;
`

export const ColorBox = styled.div`
  width: 0;
  height: 0;
`

/* Section Wrapper */
export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  padding-top: 5px;
  padding-bottom: 10px;
`

/* Section Header */
export const SectionHeader = styled.div`
  background: ${tokens.color_t_black_200};
  line-height: 2;
  padding-left: 10px;
`

/* Card */
export const Card = styled.div`
  padding-bottom: 10px;
  display: flex;
  gap: 8px;
  width: 100%;
  min-width: 0;
`

/* Table */
export const CustomTable = styled.div`
  display: table;
  width: 100%;
  table-layout: fixed;
  font-size: 14px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 5px;
  flex: 2;
  min-width: 0;
  font-family: Motiva, Helvetica, Arial, sans-serif;
`

export const Row = styled.div`
  display: table-row;
`

export const Cell = styled.div`
  display: table-cell;
  padding: 6px 0;
  vertical-align: middle;
  word-break: break-word;
`


export const Header = styled(Row)`
  font-weight: 600;
  background: ${tokens.color_t_black_200};
  text-transform: uppercase;
  
`

/* Preview */
export const Preview = styled.div` 
 display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  min-width: 0;         
  overflow: hidden;    
  flex: 1;
`

/* Typography */
export const Title = styled.div(props => ({
  ...props,
  color: tokens.color_black,
  maxWidth: '100%',
}))