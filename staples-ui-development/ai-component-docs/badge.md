# Badge

Also see Label component

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Badge } from 'staples-ui/dist/components/Badge/Badge'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.string.isRequired | - | Appearance | The text that appears in the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `size` | PropTypes.oneOf(['sm', 'lg']) | - | Appearance | Determines the size for the component. |
| `title` | PropTypes.string | - | ADA | Sets the title and aria-label. |
| `type` | PropTypes.oneOf(badgeTypes) | - | Appearance | Determined the Badge type. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Badge
  type="product"
  size="lg"
>
  {args.children}
</Badge>
```
