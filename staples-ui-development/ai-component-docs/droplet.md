# Droplet

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Droplet } from 'staples-ui/dist/components/Droplet/Droplet'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Accessible name for the droplet and badge. When empty, the icon is decorative and the badge number remains text. |
| `color` | PropTypes.string | - | Appearance | Sets the color of the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component that is applied to the Droplet container |
| `number` | PropTypes.oneOfType([PropTypes.string, PropTypes.number]) | - | Appearance | Adds number inside component. |
| `size` | PropTypes.number | - | Appearance | Sets the size of the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Droplet />
```
