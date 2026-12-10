# Row

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Row } from 'staples-ui/dist/components/Grid/Grid'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `align` | PropTypes.string | - | - | - |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Appearance | Should contain your content. |
| `customCSS` | - | - | Markup | To customize the css properties. |
| `id` | - | - | Markup | The unique id for the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Container } from 'staples-ui/dist/components/Grid/Grid'
import { Column } from 'staples-ui/dist/components/Grid/Grid'

<Container>
    <Row>
      <Column span={12}>
        <ColoredCard color={0}>
          With one Column span=12, the content will be centered on the page and a margin will exist around the content.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column>
        <ColoredCard color={0}>
          With one Column span=12, the content will be centered on the page and a margin will exist around the content.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column span={6}>
        <ColoredCard color={1}>
          With Column span=6, the content in column will take up half the page width.
        </ColoredCard>
      </Column>
      <Column span={6}>
        <ColoredCard color={2}>
          With Column span=6, the content in column will take up half the page width.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column span={4}>
        <ColoredCard color={7}>
          Column span=4
        </ColoredCard>
      </Column>
      <Column span={4}>
        <ColoredCard color={6}>
          Column span=4
        </ColoredCard>
      </Column>
      <Column span={4}>
        <ColoredCard color={5}>
          Column span=4
        </ColoredCard>
      </Column>
    </Row>
    <Row align="center">
      <Column span={7}>
        <ColoredCard color={7}>
          Column span=7. If column greater than 12 spans it falls onto next row and center aligned as default props.
        </ColoredCard>
      </Column>
      <Column span={5}>
        <ColoredCard color={6}>
          Column span=5
        </ColoredCard>
      </Column>
      <Column span={4}>
        <ColoredCard color={5}>
          Column span=4
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column spanXS={12} spanSM={12} spanMD={6} spanLG={6}>
        <ColoredCard color={7}>
          Based on window size it takes span, EX: spanXS=12 spanSM=12 spanMD=6 spanLG=6
        </ColoredCard>
      </Column>
      <Column spanXS={12} spanSM={12} spanMD={6} spanLG={6}>
        <ColoredCard color={6}>
          Based on window size it takes span, EX: spanXS=12 spanSM=12 spanMD=6 spanLG=6
        </ColoredCard>
      </Column>
      <Column spanXS={12} spanSM={12} spanMD={10} spanLG={8}>
        <ColoredCard color={5}>
          Based on window size it takes span, EX: spanXS=12 spanSM=12 spanMD=10 spanLG=8
        </ColoredCard>
      </Column>
    </Row>
  </Container>
```
