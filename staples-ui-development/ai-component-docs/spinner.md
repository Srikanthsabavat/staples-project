# Spinner

The Spinner component is themed so will show a Staples branded spinner or a generic one. The __color__ prop can override the generic themed spinner color.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Spinner } from 'staples-ui/dist/components/Animations/Spinner'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `altText` | PropTypes.string | - | ADA | aria-label for the component. |
| `color` | PropTypes.string | - | Appearance | Determines the color of the non-Staples themed spinner. The themed spinner uses the theme brand color by default. Use brand for theme-aware brand coloring. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `size` | PropTypes.oneOf(['xs', 'sm', 'lg']) | - | Appearance | Determines the size for the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Spinner
  size="lg"
 />
```
