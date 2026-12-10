import React from 'react'
import { ColoredCard } from '../../doc-components/ColoredCard'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Container, Row, Column } from './Grid'
import { GridCode, ContainerDescription } from './Grid.docs'

export default {
  title: 'Components/Layout/Container',
  component: Container,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.container,
    },
    docs: {
      description: {
        component: ContainerDescription,
      },
      source: {
        code: GridCode,
      },
    },
  },
  argTypes: {
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'Should contain your content.',
    },
    noMargin: {
      table: { category: 'Appearance' },
      description: 'Remove the general page margin.',
    },
  },
}

const ContainerStory = () => (
  <Container
    backgroundColor="color_red_600"
  >
    <Row>
      <Column>
        <ColoredCard
          color={0}
        >
          With one Column, the content will be centered on the page and a margin will exist around the content.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column>
        <ColoredCard
          color={1}
        >
          With two Columns, the content in each column will take up half the page width.
        </ColoredCard>
      </Column>
      <Column>
        <ColoredCard
          color={2}
        >
          For Columns that are not equal size, spans can be specified.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column
        span={4}
      >
        <ColoredCard
          color={7}
        >
          Column span=4. The 12 column grid can be defined by Columns specifying the appropriate spans that will add up to 12.
        </ColoredCard>
      </Column>
      <Column
        span={4}
      >
        <ColoredCard
          color={6}
        >
          Column span=4
        </ColoredCard>
      </Column>
      <Column
        span={4}
      >
        <ColoredCard
          color={5}
        >
          Column span=4
        </ColoredCard>
      </Column>
    </Row>
  </Container>
)

export const Base = ContainerStory.bind({})
