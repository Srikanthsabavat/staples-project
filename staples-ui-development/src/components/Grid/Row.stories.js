import React from 'react'
import { ColoredCard } from '../../doc-components/ColoredCard'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Container, Row, Column } from './Grid'
import { GridCode, RowDescription } from './Grid.docs'

export default {
  title: 'Components/Layout/Row',
  component: Row,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.row,
    },
    docs: {
      description: {
        component: RowDescription,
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
  },
}

const RowStory = () => (
  <Container>
    <Row>
      <Column
        span={12}
      >
        <ColoredCard
          color={0}
        >
          With one Column span=12, the content will be centered on the page and a margin will exist around the content.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column>
        <ColoredCard
          color={0}
        >
          With one Column span=12, the content will be centered on the page and a margin will exist around the content.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column
        span={6}
      >
        <ColoredCard
          color={1}
        >
          With Column span=6, the content in column will take up half the page width.
        </ColoredCard>
      </Column>
      <Column
        span={6}
      >
        <ColoredCard
          color={2}
        >
          With Column span=6, the content in column will take up half the page width.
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
          Column span=4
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
    <Row
      align="center"
    >
      <Column
        span={7}
      >
        <ColoredCard
          color={7}
        >
          Column span=7. If column greater than 12 spans it falls onto next row and center aligned as default props.
        </ColoredCard>
      </Column>
      <Column
        span={5}
      >
        <ColoredCard
          color={6}
        >
          Column span=5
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
    <Row>
      <Column
        spanXS={12}
        spanSM={12}
        spanMD={6}
        spanLG={6}
      >
        <ColoredCard
          color={7}
        >
          Based on window size it takes span, EX: spanXS=12 spanSM=12 spanMD=6 spanLG=6
        </ColoredCard>
      </Column>
      <Column
        spanXS={12}
        spanSM={12}
        spanMD={6}
        spanLG={6}
      >
        <ColoredCard
          color={6}
        >
          Based on window size it takes span, EX: spanXS=12 spanSM=12 spanMD=6 spanLG=6
        </ColoredCard>
      </Column>
      <Column
        spanXS={12}
        spanSM={12}
        spanMD={10}
        spanLG={8}
      >
        <ColoredCard
          color={5}
        >
          Based on window size it takes span, EX: spanXS=12 spanSM=12 spanMD=10 spanLG=8
        </ColoredCard>
      </Column>
    </Row>
  </Container>
)

export const Base = RowStory.bind({})
