# UtilityGrid

A 5 card CSS Grid element that will configure itself based on the viewport and order and align the cards it&apos;s given

## Import

Import directly from the component module to preserve tree shaking.

```js
import { UtilityGrid } from 'staples-ui/dist/components/Grid/UtilityGrid'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Appearance | Should contain 5 Card elements with content. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Card } from 'staples-ui/dist/components/Card/Card'

<UtilityGrid>
    <Card backgroundColor="color_green_200" margin={0}>
      <Big>
        1
      </Big>
    </Card>
    <Card backgroundColor="color_pink_200" margin={0}>
      <Big>
        2
      </Big>
    </Card>
    <Card backgroundColor="color_blue_100" margin={0}>
      <Big>
        3
      </Big>
    </Card>
    <Card backgroundColor="color_yellow_200" margin={0}>
      <Big>
        4
      </Big>
    </Card>
    <Card backgroundColor="color_navy_200" margin={0}>
      <Big>
        5
      </Big>
    </Card>
  </UtilityGrid>
```
