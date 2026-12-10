import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { Button } from '../Button/Button'
import { QuantityBadge } from '../Icon/QuantityBadge'
import { Link } from '../Link/Link'
import { NotificationBubble } from './NotificationBubble'
import { notificationBubbleDocs, InfoNotificationBubbleCode, SuccessNotificationBubbleCode, WarningNotificationBubbleCode, FailureNotificationBubbleCode, NotificationBorderBubbleCode } from './NotificationBubble.docs'

export default {
  title: 'Components/Feedback/NotificationBubble',
  component: NotificationBubble,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.notificationBubble,
    },
    docs: {
      description: {
        component: notificationBubbleDocs,
      },
    },
  },
  args: {
    variant: 'success',
    maxWidth: false,
    showCloseBtn: false,
    isCustomIcon: false,
  },
  argTypes: {
    variant: {
      table: { category: 'Appearance' },
      description: 'notification bubble variant can be success, failure, info & warning',
    },
    isAnimate: {
      table: { category: 'Appearance' },
      description: 'When user needs slide animation. Default isAnimate prop is false',
    },
    maxWidth: {
      table: { category: 'Appearance' },
      description: 'set maxwidth prop if needed',
    },
    showCloseBtn: {
      table: { category: 'Appearance' },
      description: 'show close button if needed',
    },
    isCustomIcon: {
      table: { category: 'Appearance' },
      description: 'When user needs custom icon then pass isCustomIcon true. Default icon will not work',
    },
    textSize: {
      table: { category: 'Appearance' },
      description: 'set textSize md or lg',
    },
    onClose: {
      action: 'close button clicked',
      table: { category: 'Callbacks' },
      description: 'callback function on close of button',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'text and/or icon content of notification bubble',
    },
    textColor: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'using textColor props. change the text color of notification bubble',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    noBorder: {
      table: { category: 'Markup' },
      description: 'To remove the border around the notification bubble',
    },
  },
}

const StyledIconWrapper = styled.div`
  display: flex;
  min-width: 21px;
`
const StyledContent = styled.div`
  padding-left: 25px;
  font-size: 16px;
`

const NotificationBubbleStory = (args) => {
  const { ...rest } = args
  return (
    <NotificationBubble
      variant="success"
      {...rest}
      isAnimate
    >
      Notification Example
    </NotificationBubble>
  )
}

export const Base = NotificationBubbleStory.bind({})

Base.args = {}

export const InfoNotificationSparq = () => <NotificationBubble
  variant="info"
>
  Info example
</NotificationBubble>
InfoNotificationSparq.parameters = {
  docs: {
    source: {
      code: InfoNotificationBubbleCode,
    },
  },
}
export const SuccessNotificationSparq = () => <NotificationBubble
  variant="success"
>
  Success Example
</NotificationBubble>
SuccessNotificationSparq.parameters = {
  docs: {
    source: {
      code: SuccessNotificationBubbleCode,
    },
  },
}
export const WarningNotificationSparq = () => (
  <NotificationBubble
    variant="warning"
  >
    Warning Example
    {' '}
    <Link
      href="/"
    >
      Example Link
    </Link>
  </NotificationBubble>
)
WarningNotificationSparq.parameters = {
  docs: {
    source: {
      code: WarningNotificationBubbleCode,
    },
  },
}
export const FailureNotificationSparq = () => (
  <div>
    <NotificationBubble
      variant="failure"
    >
      Failure Example
      <div>
        <Button
          variant="primary"
          customCSS="margin-top: 10px;"
        >
          Button Example
        </Button>
      </div>
    </NotificationBubble>
  </div>
)
FailureNotificationSparq.parameters = {
  docs: {
    source: {
      code: FailureNotificationBubbleCode,
    },
  },
}

export const QtyBadgeNotificationSparq = (args) => {
  const { variant } = args
  return (
    <NotificationBubble
      variant={variant}
      isCustomIcon
    >
      <>
        <StyledIconWrapper>
          <QuantityBadge
            name="cart"
            size="sm"
          >
            5
          </QuantityBadge>
        </StyledIconWrapper>
        <StyledContent>
          Quantity Badge Example
        </StyledContent>
      </>
    </NotificationBubble>
  )
}

export const NotificationSparqWithoutBorder = () => (
  <NotificationBubble
    variant="failure"
    textColor="color_red_600"
    noBorder
  >
    Without border example
  </NotificationBubble>
)

export const NotificationSparqAnimate = () => (
  <NotificationBubble
    variant="success"
    isAnimate
  >
    Notification example with animation
  </NotificationBubble>
)

NotificationSparqWithoutBorder.parameters = {
  docs: {
    source: {
      code: NotificationBorderBubbleCode,
    },
  },
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.notificationbubble.id}
/>
