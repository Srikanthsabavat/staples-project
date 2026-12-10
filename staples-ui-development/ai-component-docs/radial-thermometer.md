# RadialThermometer

## Import

Import directly from the component module to preserve tree shaking.

```js
import { RadialThermometer } from 'staples-ui/dist/components/RadialThermometer/RadialThermometer'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `amount` | PropTypes.number | - | Behavior | Sets the value for the component based off the variant. |
| `ariaLabel` | PropTypes.string | - | ADA | What the screen reader should read to the user when label is not there. |
| `color` | PropTypes.oneOf(['brand', 'brand_primary', 'color_green_600', 'color_blue_500', 'color_yellow_600']) | - | Appearance | Sets the color of the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `label` | PropTypes.string | - | Appearance | Optional label that will appear on top of the component. |
| `size` | PropTypes.oneOf(['xs', 'sm', 'lg', 'xl', 'xxl']) | - | Appearance | Sets the size of the component. |
| `subtext` | PropTypes.oneOf(['left', 'to go', 'needed']) | - | Behavior | Sets the text for the component. Used only with the variant "dollar". |
| `total` | PropTypes.number | - | Behavior | Sets the total value of the component. Used only with the variant "dollar". |
| `variant` | PropTypes.oneOf(['percent', 'dollar']) | - | Behavior | Sets text inside the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<RadialThermometer amount={24} total={100} />
```
