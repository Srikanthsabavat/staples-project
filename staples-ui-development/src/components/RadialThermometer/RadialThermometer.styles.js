import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

const BORDER = {
  xxl: '25px',
  xl: '21px',
  lg: '15px',
  sm: '5px',
  xs: '4px',
}

const FONT_SIZE = {
  xxl: '32px',
  xl: '30px',
  lg: '24px',
  sm: '16px',
  xs: '14px',
}

const HEIGHT = {
  xxl: '240px',
  xl: '200px',
  lg: '150px',
  sm: '90px',
  xs: '56px',
}

const WIDTH = {
  xxl: '240px',
  xl: '200px',
  lg: '150px',
  sm: '90px',
  xs: '56px',
}

const SUB_TEXT_FONT_SIZE = {
  xxl: '20px',
  xl: '18px',
  lg: '16px',
  sm: '14px',
  xs: '14px',
}

export const RadialWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  ${props => props.customCSS ? props.customCSS : ''};
`
export const Radial = styled.div`
  display: inline-flex;
  position: relative;
  height: ${(props) => HEIGHT[props.size]};
  width: ${(props) => WIDTH[props.size]};
  > svg {
    position: absolute;
    height: inherit;
    width: inherit;
    fill: none;
    left: 0;
    top: 0;
  }
`
export const Circle = styled.div`
  display: inline-flex;
  position: relative;
  background: ${tokens.color_white};
  height: inherit;
  width: inherit;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: ${(props) => BORDER[props.size]}
    solid ${tokens.color_gray_100};
`
export const Text = styled.div`
  text-align: center;
  font-size: ${(props) => FONT_SIZE[props.size]};
  font-family: ${typography.type.motiva_bold};
`

export const SubText = styled.div`
  font-size: ${(props) => SUB_TEXT_FONT_SIZE[props.size]};
`

export const Label = styled.div`
  display: flex;
  padding-bottom: 5px;
`
