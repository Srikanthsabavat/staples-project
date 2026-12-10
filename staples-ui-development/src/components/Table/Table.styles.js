import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const Checkbox = styled.td`
  padding: 10px;
  border-bottom: 1px solid ${tokens.color_gray_200};
  min-width: 50px;
`

export const StickyCheckbox = styled.td`
  position: sticky;
  border-bottom: 1px solid ${tokens.color_gray_200};
  left: 0;
  padding: 10px;
  min-width: 50px;
  background-color: ${(props) => (props.isSelected ? tokens.color_blue_100 : tokens.color_white)};
`


export const ToggleBox = styled.td`
  padding: 10px;
  border-bottom: 1px solid ${tokens.color_gray_200};
  min-width: 100px;
  text-align: center;
`

export const StickyToggleBox = styled.td`
  position: sticky;
  border-bottom: 1px solid ${tokens.color_gray_200};
  left: 0;
  padding: 10px;
  min-width: 50px;
  background-color: ${(props) => (props.isSelected ? tokens.color_blue_100 : tokens.color_white)};
`


export const CheckboxHeader = styled.th`
  padding: 10px;
  background-color: ${tokens.color_white};
  border-bottom: 1px solid ${tokens.color_gray_200};
  text-align: left;
  cursor: pointer;
  width: 50px;
`

export const StickyCheckboxHeader = styled.th`
  position: sticky;
  left: 0;
  z-index: 1;
  padding: 10px;
  background-color: ${tokens.color_white};
  border-bottom: 1px solid ${tokens.color_gray_200};
  text-align: left;
  cursor: pointer;
  width: 50px;
  background-color: ${tokens.color_white};
`

export const ToggleHeader = styled.th`
  color: ${tokens.color_gray_800};
  font-family: ${typography.type.motiva_medium};
  font-size: 14px;
  text-transform: uppercase;
  padding: 10px;
  background-color: ${tokens.color_white};
  border-bottom: 1px solid ${tokens.color_gray_200};
  text-align: center;
  cursor: pointer;
`

export const StickyToggleHeader = styled.th`
  position: sticky;
  left: 0;
  z-index: 1;
  padding: 10px;
  background-color: ${tokens.color_white};
  border-bottom: 1px solid ${tokens.color_gray_200};
  text-align: left;
  cursor: pointer;
  width: 50px;
  background-color: ${tokens.color_white};
`

export const PopoverContainer = styled.div`
  position: relative;
`
export const PopoverMenu = styled.div`
  position: absolute;
  top: ${(props) => props.top};
  bottom: ${(props) => props.bottom};
  right: 37px;
  z-index: 3;
  min-width: 150px;
  background-color: ${tokens.color_white};
  border: 1px solid ${tokens.color_gray_200};
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  display: ${(props) => (props.isOpen ? 'block' : 'none')};
  transform: ${(props) => props.transform};
`
export const PopoverMenuBottom = styled.div`
  position: absolute;
  bottom: 0;
  right: 37px;
  z-index: 3;
  min-width: 150px;
  background-color: ${tokens.color_white};
  border: 1px solid ${tokens.color_gray_200};
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  display: ${(props) => (props.isOpen ? 'block' : 'none')};
`
export const PopoverMenuItem = styled.a`
  display: block;
  padding: 8px 16px;
  color: ${tokens.color_gray_600};
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background-color: ${tokens.color_blue_100};
    text-decoration: none;
  }
`
export const IconContainer = styled.span`
  padding-right: 5px;
`

export const TableCellContainer = styled.td`
  font-family: ${typography.type.motiva_light};
  font-size: 16px;
  padding: 10px;
  border-bottom: 1px solid ${tokens.color_gray_200};
  min-width: 100px;
`

export const StickyCell = styled.td`
  font-family: ${typography.type.motiva_light};
  font-size: 16px;
  position: sticky;
  left: ${(props) => (props.selectable ? '50px' : '-3px')};
  border-bottom: 1px solid ${tokens.color_gray_200};
  min-width: 180px;
  padding: 10px;
  background-color: ${(props) => (props.isSelected ? tokens.color_blue_100 : tokens.color_white)};
  &:after {
    box-shadow: inset 10px 0 8px -8px rgba(5, 5, 5, 0.06);
    position: absolute;
    top: 0;
    right: 0;
    bottom: -1px;
    width: 30px;
    transform: translateX(100%);
    transition: box-shadow 0.3s;
    content: '';
    pointer-events: none;
  }
`
export const Link = styled.a`
  cursor: pointer;
  font-weight: bold;
  color: ${tokens.color_black}
  text-decoration: underline;

  &:hover {
    color: ${tokens.color_black}
  }
`
export const StickyCellMoreAction = styled.td`
  font-size: 16px;
  position: sticky;
  right: 0;
  border-bottom: 1px solid ${tokens.color_gray_200};
  background-color: ${(props) => (props.isSelected ? tokens.color_blue_100 : tokens.color_white)};
  &:after {
    border-left: 3px solid rgba(5, 5, 5, 0.06);
    position: absolute;
    top: 0;
    left: 0;
    bottom: -1px;
    content: '';
    pointer-events: none;
  }
`

export const Container = styled.div`
  overflow-x: auto;
  border: 1px solid ${tokens.color_gray_200};
  border-radius: 8px;
  height: ${(props) => (props.height ? `${props.height}px` : 'auto')};
`

export const LessRowContainer = styled.div`
  overflow-x: auto;
  border: 1px solid ${tokens.color_gray_200};
  border-radius: 8px;
  min-height: 300px;
  height: ${(props) => (props.height ? `${props.height}px` : 'auto')};
`

export const FixedContainer = styled.div`
  height: ${(props) => (props.height ? `${props.height}px` : 'auto')};
  overflow: auto;
  border: 1px solid ${tokens.color_gray_200};
  border-radius: 8px;
`

export const CellActionContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const Header = styled.thead``

export const FixedHeader = styled.thead`
  position: sticky;
  top: -1px;
  background-color: ${tokens.color_white};
  z-index: 1;
  &:after {
    box-shadow: 0 10px 8px -10px rgba(5, 5, 5, 0.06);
    content: '';
    pointer-events: none;
  }
`

export const HeaderCell = styled.th`
  color: ${tokens.color_gray_800};
  font-family: ${typography.type.motiva_medium};
  font-size: 14px;
  text-transform: uppercase;
  padding: 10px;
  background-color: ${tokens.color_white};
  border-bottom: 1px solid ${tokens.color_gray_200};
  text-align: left;
  cursor: pointer;
  min-width: ${(props) => (props.isActionColumn ? 'auto' : '180px')};
`

export const StickyHeaderCell = styled.th`
  position: sticky;
  left: ${(props) => (props.selectable ? '50px' : '-3px')};
  background-color: ${tokens.color_white};
  z-index: 1;
  padding: 10px;
  color: ${tokens.color_gray_800};
  font-family: ${typography.type.motiva_medium};
  font-size: 14px;
  text-transform: uppercase;
  border-bottom: 1px solid ${tokens.color_gray_200};
  text-align: left;
  cursor: pointer;
  min-width: ${(props) => (props.isActionColumn ? 'auto' : '180px')};
  background-color: ${tokens.color_white};
  &:after {
    box-shadow: inset 10px 0 8px -8px rgba(5, 5, 5, 0.06);
    position: absolute;
    top: 0;
    right: 0;
    bottom: -1px;
    width: 20px;
    transform: translateX(100%);
    transition: box-shadow 0.3s;
    content: '';
    pointer-events: none;
  }
`

export const TitleCellContainer = styled.div`
  padding: 10px;
  border: 1px solid ${tokens.color_gray_200};
`

export const ActionContainer = styled.div`
  display: flex;
  align-item: center;
`
export const Item = styled.span`
  padding: 0 10px;
`

export const IconText = styled.span`
  padding: 0 5px;
`

export const Divider = styled.span`
  border-left: 1px solid ${tokens.color_gray_200};
  height: 20px;
`

export const TableBody = styled.tbody``

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border: 1px solid ${tokens.color_gray_200};;
  overflow-x: auto;
  border-spacing: 0;
`

export const CheckboxInput = styled.input`
  margin-right: 5px;
  display: block;
  width: 100%;
  max-width: 100%;
  border: 1px solid ${tokens.color_black};
  padding: 8px 10px;
  font-size: 16px;
  line-height: 1em;
  color: ${tokens.color_black};
  background: ${tokens.color_white};
  transition: border-color 0.5s;
  box-shadow: none;
  border-radius: 3px;
  height: 16px;
`

export const Title = styled.p`
  padding: 0 10px;
`

export const ActionItem = styled.div``

export const HeaderRow = styled.tr`
  background-color: ${(props) => (props.isSelected ? tokens.color_blue_100 : 'transparent')};
`

export const Row = styled.tr`
  background-color: ${(props) => (props.isSelected ? tokens.color_blue_100 : 'transparent')};
  border-left: 3px solid ${tokens.color_white};
  &:hover {
    border-left: 3px solid ${tokens.color_blue_500};
  }
`

export const EditableRow = styled.tr`
  background-color: ${(props) => (props.isSelected ? tokens.color_blue_100 : 'transparent')};
  border-left: 3px solid ${tokens.color_white};
  td:last-child span {
    opacity: 0;
  }
  &:hover {
    border-left: 3px solid ${tokens.color_blue_500};
    cursor: pointer;
  }
  &:hover {
    td:last-child span {
      opacity: 1;
    }
  }
`

export const StickyRightHeaderCellApprove = styled.th`
position: sticky;
font-family: ${typography.type.motiva_medium};
font-size: 14px;
right: ${(props) => props.width-1}px;
left: 0;
background-color: ${tokens.color_white};
z-index: 2;
padding: 10px;
border-bottom: 1px solid ${tokens.color_gray_200};
text-align: center;
cursor: pointer;
width: ${(props) => props.width}px;
min-width: ${(props) => props.width}px;
max-width: ${(props) => props.width}px;
&:after {
box-shadow: inset -10px 0 8px -8px rgba(5, 5, 5, 0.06);
position: absolute;
top: 0;
left: 0;
bottom: -1px;
width: 20px;
transform: translateX(-100%);
transition: box-shadow 0.3s;
content: '';
pointer-events: none;
}
`

export const StickyRightHeaderCellDecline = styled.th`
position: sticky;
font-family: ${typography.type.motiva_medium};
font-size: 14px;
right: 0;
left: 0;
background-color: ${tokens.color_white};
z-index: 2;
padding: 10px;
border-bottom: 1px solid ${tokens.color_gray_200};
text-align: center;
cursor: pointer;
width: ${(props) => props.width}px;
min-width: ${(props) => props.width}px;
max-width: ${(props) => props.width}px;
`

export const StickyRightCellApprove = styled.td`
position: sticky;
right: ${(props) => props.width-1}px;
left: 0;
border-bottom: 1px solid ${tokens.color_gray_200};
width: ${(props) => props.width}px;
min-width: ${(props) => props.width}px;
max-width: ${(props) => props.width}px;
padding: 10px;
background-color: ${tokens.color_white};
z-index: 2;
text-align: center;
&:after {
box-shadow: inset -10px 0 8px -8px rgba(5, 5, 5, 0.06);
position: absolute;
top: 0;
left: 0;
bottom: -1px;
width: 20px;
transform: translateX(-100%);
transition: box-shadow 0.3s;
content: '';
pointer-events: none;
}
`

export const StickyRightCellDecline = styled.td`
position: sticky;
right: 0;
left: 0;
border-bottom: 1px solid ${tokens.color_gray_200};
width: ${(props) => props.width}px;
min-width: ${(props) => props.width}px;
max-width: ${(props) => props.width}px;
padding: 10px;
background-color: ${tokens.color_white};
z-index: 2;
text-align: center;
`
