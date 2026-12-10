# QuantityBadge

## Import

Import directly from the component module to preserve tree shaking.

```js
import { QuantityBadge } from 'staples-ui/dist/components/Icon/QuantityBadge'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `animation` | PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']) | - | Appearance | Deprecated legacy icon animation. Set animation on the rendered icon instead. |
| `ariaLabel` | PropTypes.string | - | Appearance | Sets the aria-label of the icon. |
| `children` | PropTypes.string | - | Appearance | Sets the number within the component. |
| `color` | PropTypes.string | - | Appearance | Sets the color of the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `icon` | PropTypes.element | - | Appearance | Rendered direct icon element to display. Takes precedence over legacy icon props. |
| `iconColor` | PropTypes.string | - | Appearance | Deprecated legacy icon color. Set color on the rendered icon instead. |
| `name` | PropTypes.string | - | Appearance | Deprecated legacy icon name, used only when icon is not provided. |
| `size` | PropTypes.oneOf(['sm', 'md']) | - | Appearance | Sets the badge size. Configure size on the rendered icon separately. |
| `stopAnimation` | PropTypes.bool | - | Appearance | Deprecated legacy animation control. Set stopAnimation on the rendered icon instead. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import CartIcon from 'staples-ui/dist/icons/cart'

<QuantityBadge
  icon={<CartIcon color="color_red_600"size={24}/>}
  size="md"
  color="color_red_600"
  customCSS=""
 />
```
