# CircleIcon

Places an icon inside a colored circle. Prefer icon={CartIcon} with a direct icon component; name remains a deprecated fallback. CircleIcon controls icon size, color, hover, inversion, and animation.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { CircleIcon } from 'staples-ui/dist/components/Icon/CircleIcon'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `animation` | PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']) | - | Appearance | Sets the infinite animation of the icon. Defaults to null. Four possible values: spin, pulse, shake, bounce. |
| `color` | PropTypes.string | - | Appearance | The color of the circle. Use <kbd>color_t_white_900</kbd> to get the outline in the smae color as the icon. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `hover` | PropTypes.bool | - | Functionality | If true, hovering the icon will swap the icon and circle colors. |
| `icon` | PropTypes.elementType | - | Appearance | Direct icon component to render. Takes precedence over name. |
| `iconColor` | PropTypes.string | - | Appearance | The color of the icon. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `invert` | PropTypes.bool | - | Functionality | Send this boolean to swap the icon and circle colors. |
| `name` | PropTypes.string | - | Appearance | Deprecated legacy icon name, used only when icon is not provided. |
| `shadow` | PropTypes.bool | - | Appearance | Send this boolean to get a shadow around the circle. |
| `size` | PropTypes.number | - | Appearance | The pixel size of the icon. The circle will be sized as 2X greater than the icon size. |
| `stopAnimation` | PropTypes.bool | - | Appearance | Stops the animation of the icon. Defaults to false. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import InkDropsIcon from 'staples-ui/dist/icons/ink-drops'

<CircleIcon
  icon={InkDropsIcon}
  color="color_red_600"
  iconColor="color_white"
  size={50}
 />
```
