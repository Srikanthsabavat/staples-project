import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Label } from './Label'
import { labelDocs, labelCode } from './Label.docs'

export default {
  title: 'components/Display/Label',
  component: Label,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.label,
    },
    docs: {
      description: {
        component: labelDocs,
      },
      source: {
        code: labelCode,
      },
    },
  },
  argTypes: {
    children: {
      table: { category: 'Appearance' },
      description: 'sets the label text',
    },
    title: {
      table: { category: 'ADA' },
      description: 'sets the title and aria-label',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'changes display variant of label',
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
}

const LabelStory = (args) => {
  const { variant, children } = args
  return (
    <div
      style={{
        backgroundColor: variant === 'alert' ? 'grey' : 'transparent',
        padding: variant === 'alert' ? '10px' : '',
      }}
    >
      <Label
        {...args}
      >
        {children}
      </Label>
    </div>
  )
}

export const Base = LabelStory.bind({})

Base.args = {
  variant: 'alert',
  children: 'label text',
  title: 'label title',
  customCSS: '',
}

export const newLabel = () => (
  // <div> for display purposes only
  <div
    style={{ backgroundColor: 'grey', padding: '10px' }}
  >
    <Label
      variant="alert"
    >
      new
    </Label>
  </div>
)
export const infoLabel = () => <Label
  variant="info"
>
  info
</Label>

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.label.id}
/>
