import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { ProgressIndicator } from './ProgressIndicator'

export default {
  title: 'Components/Feedback/ProgressIndicator',
  component: ProgressIndicator,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    selectedStep: {
      options: [1, 2, 3, 4, 5, 6],
      table: { category: 'Appearance' },
      description: 'Sets the current step. Set this to one more than the number of progress steps to mark every step completed.',
    },
    version: {
      table: { category: 'Appearance' },
      description: 'Style variant.',
    },
    progressSteps: {
      table: { category: 'Appearance' },
      description: 'Sets the number of steps from the indices of the array using the values as the strings for the steps.',
    },
    fontSize: {
      table: { category: 'Appearance' },
      description: 'Progress steps font size.',
    },
    currentStatusColor: {
      table: { category: 'Appearance' },
      description: 'Approved token color for the current status indicator.',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'Set the inline height for ProgressIndicator. Height props allow numbers only',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.progressIndicator,
    },
  },
}

const ProgressIndicatorStory = (args) => <ProgressIndicator
  {...args}
>
  ProgressIndicator Example
</ProgressIndicator>

export const Base = ProgressIndicatorStory.bind({})

Base.args = {
  progressSteps: ['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5'],
  selectedStep: 3,
  version: 1,
  currentStatusColor: undefined,
  customCSS: '',
  id: '',
}

export const CompletedWithFinalCheckmark = ProgressIndicatorStory.bind({})

CompletedWithFinalCheckmark.args = {
  progressSteps: ['Cart', 'Delivery', 'Payment', 'Review', 'Complete'],
  selectedStep: 6,
  version: 2,
  currentStatusColor: 'orange',
  customCSS: '',
  id: '',
}

export const SecondaryStyle = ProgressIndicatorStory.bind({})

SecondaryStyle.args = {
  progressSteps: ['Cart', 'Delivery', 'Payment', 'Review', 'Complete'],
  selectedStep: 3,
  version: 2,
  currentStatusColor: 'orange',
  customCSS: '',
  id: '',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.progressindicator.id}
/>
