# DropletHighlight

## Import

Import directly from the component module to preserve tree shaking.

```js
import { DropletHighlight } from 'staples-ui/dist/components/Droplet/DropletHighlight'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Accessible name for the droplet and badge. When empty, the icon is decorative and the badge number remains text. |
| `color` | PropTypes.string | - | Appearance | Sets the color of the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `direction` | PropTypes.oneOf(['vertical', 'horizontal']) | - | Appearance | Sets the direction of additional information to be displayed vertically or horizontally. |
| `id` | - | - | Markup | The unique id for the component that is applied to the Droplet highlight container |
| `number` | PropTypes.number | - | Appearance | Adds number inside component. |
| `pages` | PropTypes.string | - | Appearance | Use this props to indicate the approximate number of pages the ink cartridge yields. |
| `size` | PropTypes.oneOf(['sm', 'md']) | - | Appearance | Sets the size of the component. |
| `yieldType` | PropTypes.string | - | Appearance | Use this prop to indicate the yield type. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<DropletHighlight />
```
