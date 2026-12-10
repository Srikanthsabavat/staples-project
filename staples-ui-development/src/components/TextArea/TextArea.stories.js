import React, { useState } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { TextArea } from './TextArea'
import { docs, code, TextAreaUpdateValueCode } from './TextArea.docs'

export default {
  title: 'Components/Forms/TextArea',
  component: TextArea,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    name: {
      table: { category: 'Markup' },
      description: 'Name of the Text Area. We use it as id of Text Area.',
    },
    value: {
      table: { category: 'Markup' },
      description: 'Default value set into textarea.',
    },
    placeholder: {
      table: { category: 'Appearance' },
      description: 'Place Holder for the Text Area.',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'Height of the Text Area.',
    },
    maxLength: {
      table: { category: 'State Control' },
      description: 'Max number of characters that can be given in the Text Area.',
    },
    label: {
      table: { category: 'Appearance' },
      description: 'Label of the Text Area.',
    },
    disabled: {
      table: { category: 'Appearance' },
      description: 'Disable the Text Area so the no input can be given.',
    },
    isRequired: {
      table: { category: 'Appearance' },
      description: 'Boolean for making the field mandatory.',
    },
    errorMsg: {
      table: { category: 'Appearance' },
      description: 'Error message of the Text Area.',
    },
    onChange: {
      actions: 'onChange callback',
      table: { category: 'Callbacks' },
      description: 'Callback fires onChange. Parameters sent with callback (this, event, value).',
    },
    onBlur: {
      action: 'onBlur callback',
      table: { category: 'Callbacks' },
      description: 'Callback fires onBlur. Parameters sent with callback (this, event, value).',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    id: {
      table: { category: 'Markup' },
      description: 'Id of the Text Area wrapper.',
    },
    labelBGColor: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Change label background for Label',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Aria label for field. Default is empty string.',
    },
    clearClickHandler: {
      table: { category: 'Callbacks' },
      description: 'callback function on click of clear button of TextArea. ',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.textArea,
    },
    docs: {
      description: {
        component: docs,
      },
      source: {
        code,
      },
    },
  },
}

const TextAreaStory = (args) => {
  const StoryContainer = styled.div`
    margin: 5vh auto;
    min-width: 90px;
    width: 15vw;
  `
  return (
    <StoryContainer>
      <TextArea
        {...args}
      />
    </StoryContainer>
  )
}

export const Base = TextAreaStory.bind({})

Base.args = {
  name: 'Notes',
  placeholder: 'Hint text',
  height: 68,
  maxLength: 100,
  label: 'Notes',
  disabled: false,
  isRequired: false,
}

const TextAreaUpdateValueDemo = () => {
  const [value, setValue] = useState('Initial')
  return (
    <TextArea
      name="Notes"
      placeholder="Hint text"
      height={68}
      maxLength={100}
      label="Notes"
      onChange={(e) => {
        setValue(`${e.currentTarget ? e.currentTarget.value : ''}`)
      }}
      value={value}
    />
  )
}

export const TextAreaUpdateValue = (args) => (
  <TextAreaUpdateValueDemo
    {...args}
  />
)

TextAreaUpdateValue.parameters = {
  docs: {
    source: {
      code: TextAreaUpdateValueCode,
    },
  },
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.textarea.id}
/>
