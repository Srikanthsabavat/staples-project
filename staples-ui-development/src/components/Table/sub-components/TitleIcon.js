import React from 'react'
import AccountIcon from '../../../icons/account'
import CloseIcon from '../../../icons/close'
import DeleteIcon from '../../../icons/delete'
import MailAndShipIcon from '../../../icons/mail-and-ship'
import {
  TitleCellContainer,
  ActionContainer,
  Item,
  Divider,
  IconText,
} from '../Table.styles'

const TitleIcon = ({ children }) => {
  return (
    <TitleCellContainer data-sui>
      <ActionContainer>
        <Item>{children}</Item>
        <Divider />
        <Item>
          <DeleteIcon
            size={16}
            color="color_gray_400"
            onClick={() => {}}
            data-testid="delete-icon"
          />
          <IconText>Delete</IconText>
        </Item>
        <Item>
          <MailAndShipIcon
            size={16}
            color="color_gray_400"
            onClick={() => {}}
            data-testid="ship-icon"
          />
          <IconText>Add ship to</IconText>
        </Item>
        <Item>
          <CloseIcon
            size={16}
            color="color_gray_400"
            onClick={() => {}}
            data-testid="close-icon"
          />
          <IconText>Remove ship to</IconText>
        </Item>
        <Item>
          <AccountIcon
            size={16}
            color="color_gray_400"
            onClick={() => {}}
            data-testid="account-icon"
          />
          <IconText>Add users to approvals group</IconText>
        </Item>
      </ActionContainer>
    </TitleCellContainer>
  )
}

export default TitleIcon
