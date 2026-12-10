import React from 'react'
import styled from 'styled-components'
import { Square } from '../../doc-components'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { FlexContainer } from './FlexContainer'

export default {
  title: 'Components/Layout/FlexContainer',
  component: FlexContainer,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.flexContainer,
    },
  },
  argTypes: {
    children: {
      table: { category: 'Functionality' },
      description: 'The content of the component',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component',
    },
    horizontal: {
      table: { category: 'Functionality' },
      description: 'horizontal positioning of flex child elements',
    },
    vertical: {
      table: { category: 'Functionality' },
      description: 'vertical positioning of flex child elements',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
  decorators: [
    (Story) => (
      <Spacer>
        <Story />
      </Spacer>
    ),
  ],
}

const Spacer = styled.div`
  margin: 150px 0;
`

const FlexContainerStory = (args) => (
  <FlexContainer
    {...args}
  >
    <Square
      color="color_pink_200"
    />
    <Square
      color="color_green_200"
    />
    <Square
      size={60}
    />
  </FlexContainer>
)

export const Base = FlexContainerStory.bind({})

Base.args = {
  id: 'FlexContainer-story',
}
