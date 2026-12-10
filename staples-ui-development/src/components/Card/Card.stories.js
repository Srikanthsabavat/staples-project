import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { Card } from './Card'

const backgroundColorNames = colorNames.filter((colorName) => colorName.startsWith('background_'))

export default {
  title: 'Components/Layout/Card',
  component: Card,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    backgrounds: {
      default: 'gray',
    },
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.card,
    },
  },
  args: {
    padding: 'lg',
    margin: 12,
    borderRadius: 'lg',
    isHover: true,
    isBorder: true,
    children: '',
    backgroundColor: 'color_white',
    isClickable: false,
  },
  argTypes: {
    padding: {
      table: { category: 'Appearance' },
      description: 'there are three possible padding for the Card, lg, md and sm.',
    },
    margin: {
      table: { category: 'Appearance' },
      description: 'defaults to 12',
    },
    borderRadius: {
      table: { category: 'Appearance' },
      description: 'there are two possible borderRadius for the Card',
    },
    isHover: {
      table: { category: 'Appearance' },
      description: 'when hover needs then pass as a true',
    },
    isBorder: {
      table: { category: 'Appearance' },
      description: 'when border needs then pass as a true',
    },
    backgroundColor: {
      table: { category: 'Appearance' },
      description: 'set background color of card',
      control: { type: 'select' },
      options: backgroundColorNames,
    },
    isClickable: {
      table: { category: 'Appearance' },
      description: 'Set to true to make the Card a button that responds to click, Enter, and Space.',
    },
    onClick: {
      action: 'card clicked',
      table: { category: 'Callbacks' },
      description: 'callback function on click of card',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'text and/or icon content of card',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'optional style overrides',
    },
  },
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  height: 150px;
  width: 150px;
  margin: 0 auto;
`

const CardStory = (args) => (
  <Container>
    <Card
      {...args}
    >
      Card Example
    </Card>
  </Container>
)

export const Base = CardStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.card.id}
/>
