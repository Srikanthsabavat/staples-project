import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { ErrorMessage } from './ErrorMessage'
import { ErrorMessageDocs } from './ErrorMessage.docs'

export default {
  title: 'Components/Feedback/ErrorMessage',
  component: ErrorMessage,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.errorMessage,
    },
    docs: {
      description: {
        component: ErrorMessageDocs,
      },
    },
  },
  argTypes: {
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    errorRef: {
      table: { category: 'Markup' },
      description: 'Ref Element for Error Message',
    },
    id: {
      table: { category: 'Markup' },
      description: 'Add your own id as needed.',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'Text and/or icon content of Error',
    },
    color: {
      table: { category: 'Appearance' },
      description: 'Set color for Error Message. Default color is color_red_600',
    },
    ariaHidden: {
      table: { category: 'ADA' },
      description: 'Defaults to true, in order to skip the ADA compliance, send false in order to get the tabIndex / ADA working. Default is true.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Set font size for Error Message. Default size is sm',
    },
    fieldNotificationType: {
      table: { category: 'Appearance' },
      description: 'Displays the warning/error icon. Default value is error.',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'Set the inline height for Error Message. Height props allow numbers only',
    },
  },
}

const ErrorMessageStory = (args) => {
  const { children, ...rest } = args
  return <ErrorMessage
    {...rest}
  >
    {children}
  </ErrorMessage>
}

export const Base = ErrorMessageStory.bind({})

Base.args = {
  children: 'Show Error Message',
}

const FieldNotificationStory = (args) => {
  const { children, ...rest } = args
  return <ErrorMessage
    {...rest}
  >
    {children}
  </ErrorMessage>
}
export const FieldNotification = FieldNotificationStory.bind({})

FieldNotification.args = {
  children: 'Show Field Notification Message',
  fieldNotificationType: 'warning',
  color: 'color_black',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.errormessage.id}
/>
