# TricolorDroplet

## Import

Import directly from the component module to preserve tree shaking.

```js
import { TricolorDroplet } from 'staples-ui/dist/components/Droplet/TricolorDroplet'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Accessible name for the droplet. When empty, the SVG is decorative and hidden from screen readers. |
| `badge` | PropTypes.bool | - | Appearance | Adds a round hole to the droplet. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component that is applied to the Tricolor container |
| `size` | PropTypes.number | - | Appearance | Sets the size of the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<TricolorDroplet
  size={32}
 />
```
