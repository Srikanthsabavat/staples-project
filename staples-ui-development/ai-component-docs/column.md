# Column

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Column } from 'staples-ui/dist/components/Grid/Grid'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Appearance | Should contain your content. |
| `customCSS` | - | - | Markup | To customize the css properties. |
| `id` | - | - | Markup | The unique id for the component. |
| `span` | - | - | Functionality | The number of spans (out of 12) that should be used, at every breakpoint. Either use this prop or specify the span by breakpoint size. |
| `spanLG` | - | - | Functionality | The number of spans at the LG breakpoint. |
| `spanMD` | - | - | Functionality | The number of spans at the MD breakpoint. |
| `spanSM` | - | - | Functionality | The number of spans at the SM breakpoint. |
| `spanXS` | - | - | Functionality | The number of spans at the XS breakpoint. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Container } from 'staples-ui/dist/components/Grid/Grid'
import { Row } from 'staples-ui/dist/components/Grid/Grid'

<Container>
    <Row>
      <Column>
        <ColoredCard color={0}>
          With one Column, the content will be centered on the page and a margin will exist around the content.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column>
        <ColoredCard color={1}>
          With two Columns, the content in each column will take up half the page width.
        </ColoredCard>
      </Column>
      <Column>
        <ColoredCard color={2}>
          For Columns that are not equal size, spans can be specified.
        </ColoredCard>
      </Column>
    </Row>
    <Row>
      <Column span={4}>
        <ColoredCard color={7}>
          Column span=4. The 12 column grid can be defined by Columns specifying the appropriate spans that will add up to 12.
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
  </Container>
```
