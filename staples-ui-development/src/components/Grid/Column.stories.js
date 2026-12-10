import React from 'react'
import { ColoredCard } from '../../doc-components/ColoredCard'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Container, Row, Column } from './Grid'
import { GridCode, ColumnDescription } from './Grid.docs'

export default {
  title: 'Components/Layout/Column',
  component: Column,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.column,
    },
    docs: {
      description: {
        component: ColumnDescription,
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
    span: {
      table: { category: 'Functionality' },
      description: 'The number of spans (out of 12) that should be used, at every breakpoint. Either use this prop or specify the span by breakpoint size.',
    },
    spanXS: {
      table: { category: 'Functionality' },
      description: 'The number of spans at the XS breakpoint.',
    },
    spanSM: {
      table: { category: 'Functionality' },
      description: 'The number of spans at the SM breakpoint.',
    },
    spanMD: {
      table: { category: 'Functionality' },
      description: 'The number of spans at the MD breakpoint.',
    },
    spanLG: {
      table: { category: 'Functionality' },
      description: 'The number of spans at the LG breakpoint.',
    },
  },
}

const ColumnStory = () => (
  <Container>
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

export const Base = ColumnStory.bind({})
