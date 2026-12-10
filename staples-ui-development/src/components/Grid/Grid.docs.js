export const GeneralGridDescription = `## The Grid

The Staples UI Grid is made up of Container, Row and Column. The Row and Column components can be used to break up page content into a simple divisions and 12-column grid spaces. The Row and Column should be used inside the Container component to have the normal page spacing and max-width of 1440. The Column component _must_ be used within the Row component.

### Breakpoint values for each span

| Span   | Range       |
| ------ | ----------- |
| spanXS | 360 - 600   |
| spanSM | 601 - 820   |
| spanMD | 821 - 1024  |
| spanLG | 1025 - 1440 |

`

export const RowDescription =
  GeneralGridDescription +
  `## Row

For a simple Row of content, where each Column should share the width of the Row evenly, simply use a number of Columns within one Row element. For example, if you want the Row to be divided into three equal width areas, use three Columns inside the row, with no other props needed.

The 12 column grid is default in the Row component with Columns specifying the appropriate spans that will add up to 12. For example to use the 12 column grid with three columns, each column should specify a span of 4.`

export const ColumnDescription =
  GeneralGridDescription +
  `## Column

For a grid that is the same at every breakpoint use the 'span' prop to indicate how many of the total column spaces each Column should span. For breakpoint aware columns, use 'spanXS', 'spanSM', 'spanMD' and 'spanLG'. 'spanXS' will default to 1.`

export const ContainerDescription =
  GeneralGridDescription +
  `## Container

The Container component is a page level container that has a max-width of 1440px. Use as a base container for page content.`

export const GridCode = `<Container>
<Row>
  <Column>
    <ColoredCard color={0}>With one Column, the content will be centered on the page and a margin will exist around the content.</ColoredCard>
  </Column>
</Row>
<Row>
  <Column>
    <ColoredCard color={1}>With two Columns, the content in each column will take up half the page width.</ColoredCard>
  </Column>
  <Column>
    <ColoredCard color={2}>For Columns that are not equal size, spans can be specified.</ColoredCard>
</Column>
</Row>
<Row>
  <Column span={4}>
    <ColoredCard color={7}>Column span=4. The 12 column grid can be defined by Columns specifying the appropriate spans that will add up to 12.</ColoredCard>
  </Column>
  <Column span={4}>
    <ColoredCard color={6}>Column span=4</ColoredCard>
  </Column>
  <Column span={4}>
    <ColoredCard color={5}>Column span=4</ColoredCard>
  </Column>
</Row>
</Container>`
