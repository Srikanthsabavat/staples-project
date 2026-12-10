import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { CheckBox } from './CheckBox'
import { checkBoxDocs } from './CheckBox.docs'

export default {
  title: 'Components/Forms/CheckBox',
  component: CheckBox,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.checkBox,
    },
    docs: {
      description: {
        component: checkBoxDocs,
      },
    },
  },
  args: {
    isChecked: false,
    size: 'lg',
    disabled: false,
    label: 'Unchecked',
    id: '',
    ariaLabel: '',
    error: false,
    tabIndex: 0,
    variant: 'light',
    isRequired: false,
  },
  argTypes: {
    size: {
      table: { category: 'Appearance' },
      description: 'Default value is lg, it change the size of text',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'Default variant is light, which is change the background',
    },
    error: {
      table: { category: 'Appearance' },
      description: 'It represent error and color is red',
    },
    ariaLabel: {
      table: { category: 'Attributes' },
      description: 'It represent ariaLabel of checkbox',
    },
    tabIndex: {
      table: { category: 'Attributes' },
      description: 'Default tabIndex is 0.',
    },
    isChecked: {
      table: { category: 'Props' },
      description: 'The property checked sets the check box checked on page load',
    },
    disabled: {
      table: { category: 'Props' },
      description: 'Boolean. Pass it to true to make a checkbox disable.',
    },
    label: {
      table: { category: 'Props' },
      description: 'A string. Displays the text for checkbox',
    },
    name: {
      table: { category: 'Props' },
      description: 'Name prop for checkbox',
    },
    onChange: {
      action: 'change event called ',
      table: { category: 'Callback Handler' },
      description: 'Call back function gets called upon select/un select of checkbox with params "event", bool, name. True when checkbox got selected otherwise false.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    customLabelCSS: {
      table: { category: 'Markup' },
      description: 'To customize the label css properties. For Example:\nfont-size: 5px',
    },
    className: {
      table: { category: 'DEPRECATED' },
      description: 'Please use customCSS.',
    },
    isRequired: {
      table: { category: 'Appearance' },
      description: 'isRequired for checkbox',
    },
  },
}

const Container = styled.div`
  background: #4d4d4f;
  padding: 20px;
`

const DisabledExamples = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0;
`

const CheckBoxStory = (args) => (
  <CheckBox
    label="Unchecked"
    {...args}
    name="Unchecked"
  />
)

export const Base = CheckBoxStory.bind({})

Base.args = {}

export const WithDarkBackgrounds = () => (
  <Container>
    <CheckBox
      label="Unchecked"
      variant="dark"
      name="Unchecked"
    />
  </Container>
)

export const DisabledState = () => (
  <DisabledExamples>
    <CheckBox
      label="Enabled"
      name="enabled"
    />
    <CheckBox
      disabled
      label="Disabled unchecked"
      name="disabled-unchecked"
    />
    <CheckBox
      disabled
      isChecked
      label="Disabled checked"
      name="disabled-checked"
    />
  </DisabledExamples>
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.checkbox.id}
/>
