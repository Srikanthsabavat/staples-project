import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

const gridColumnLayout = (size) => {
  let columnTemplate = 'repeat(3, 1fr)'
  if (size === 'sm') {
    columnTemplate = '1.5fr 1fr 1fr'
  } else if (size === 'xs') {
    columnTemplate = 'repeat(2, 1fr)'
  }
  return columnTemplate
}

const gridRowLayout = (size) => {
  let rowTemplate = '1fr 0.3fr 8fr'
  if (size === 'sm') {
    rowTemplate = '1fr 0.3fr 7fr'
  } else if (size === 'xs') {
    rowTemplate = '1fr 1fr 0.3fr 7fr'
  }
  return rowTemplate
}

const dateInputSize = (size) => {
  let dateSize = '200px'
  if (size === 'sm') {
    dateSize = '112px'
  } else if (size === 'xs') {
    dateSize = '148px'
  }
  return dateSize
}

export const RangeDatePickerContainer = styled.div`
  display: grid;
  grid-template-columns: ${(props) => gridColumnLayout(props.size)};
  grid-template-rows: ${(props) => gridRowLayout(props.size)};
  width: fit-content;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const RangeInput = styled.div`
  padding: 0 12px 0 0;
  ${(props) =>
    (props.size === 'sm' || props.size === 'xs') &&
    `
    padding: 0 8px 0 0;
    justify-self: end;
  `}
`
export const ErrorContainer = styled.label`
  display: flex;
  grid-column-start: ${(props) => (props.size === 'xs' ? '1' : '2')};
  grid-column-end: 4;
  opacity: ${(props) => (props.errorMessage ? '1' : '0')};
  ${(props) => (props.errorMessage ? 'transition: opacity 500ms ease-in' : '')};
`

export const ErrorLabel = styled.label`
  align-self: center;
  color: ${tokens.color_red_600};
  font-family: ${typography.type.motiva_light};
  font-size: ${typography.size.md};
  line-height: 14px;
  margin-left: 8px;
`

export const InputTitle = styled.label`
  font-family: ${typography.type.motiva_light};
  font-size: ${typography.size.md};
  line-height: 14px;
  position: relative;
  display: block;
  background-color: ${tokens.color_white};
  padding: 3px 6px 0 6px;
  margin: 0 0 -6px 10px;
  width: max-content;
`

export const DateInput = styled.input`
  height: 44px;
  width: ${(props) => dateInputSize(props.size)};
  background: ${tokens.color_white};
  border: 1px solid ${tokens.color_gray_400};
  color: ${tokens.color_black};
  font-family: ${typography.type.motiva_light}
  font-size: ${typography.size.lg};
  letter-spacing: 0;
  line-height: 24px;
  border-radius: 4px;
  overflow: hidden;
  padding: 0 10px;

  ${(props) =>
    props.disabled &&
    `
    background: ${tokens.color_gray_100};
    color: ${tokens.color_gray_400};
    border: 1px solid ${tokens.color_gray_500};
`}

  &::placeholder {
    color: ${tokens.color_gray_500};
  }

  &:hover {
    border: 1px solid ${tokens.color_blue_500};
  }

  &:active,
  &:focus {
    border: 2px solid;
    border-color: ${tokens.color_blue_500};
    outline: none;
  }
`