# Card

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Card } from 'staples-ui/dist/components/Card/Card'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `backgroundColor` | PropTypes.string | - | Appearance | set background color of card |
| `borderRadius` | PropTypes.oneOf(['lg', 'sm']) | - | Appearance | there are two possible borderRadius for the Card |
| `children` | PropTypes.node | - | Appearance | text and/or icon content of card |
| `customCSS` | PropTypes.string | - | Markup | optional style overrides |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `isBorder` | PropTypes.bool | - | Appearance | when border needs then pass as a true |
| `isClickable` | PropTypes.bool | - | Appearance | Set to true to make the Card a button that responds to click, Enter, and Space. |
| `isHover` | PropTypes.bool | - | Appearance | when hover needs then pass as a true |
| `margin` | PropTypes.number | - | Appearance | defaults to 12 |
| `onClick` | PropTypes.func | - | Callbacks | callback function on click of card |
| `padding` | PropTypes.oneOf(['lg', 'md', 'sm']) | - | Appearance | there are three possible padding for the Card, lg, md and sm. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Container>
    <Card
  padding="lg"
  margin={12}
  borderRadius="lg"
  isHover
  isBorder
  backgroundColor="color_white"
>
      Card Example
    </Card>
  </Container>
```
