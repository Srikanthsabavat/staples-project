import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Template } from './Template'

export default {
  title: 'Components/Example/Template',
  component: Template,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.template,
    },
  },
  // Every prop should be described here
  argTypes: {
    children: {
      table: { category: 'Functionality' },
      description: 'The content of the component',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
}

// Styled component for decorator
const TemplateStoryContainer = styled.div`
  padding: 10px;
  border: 1px black solid;
  border-radius: 5px;
`

// Args will allow the props to be changed by the Controls tab
const TemplateStory = (args) => (
  <TemplateStoryContainer>
    Click to change color
    <Template
      {...args}
    >
      Template content
    </Template>
  </TemplateStoryContainer>
)

// Bind allows Controls to work
export const Base = TemplateStory.bind({})

// Define the args needed and their default values
Base.args = {
  id: 'template-story',
}

// component changes notes - ensure component is added with unique id to versions.js
export const ChangeNotes = () => <ComponentChangeNotes
  id={components.library.id}
/>
