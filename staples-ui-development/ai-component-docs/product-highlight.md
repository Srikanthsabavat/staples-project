# ProductHighlight

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ProductHighlight } from 'staples-ui/dist/components/Icon/ProductHighlight'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `color` | PropTypes.string | - | Appearance | Deprecated legacy icon color. Set color on the rendered icon instead. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `fontSize` | PropTypes.oneOf(['sm', 'md']) | - | Appearance | Sets the font size for the second line of the text, "sm" or "md". |
| `highlight` | PropTypes.arrayOf(PropTypes.string) | - | Appearance | Sets the text that appears under the icon. |
| `icon` | PropTypes.element | - | Appearance | Rendered direct icon element to display. Takes precedence over legacy icon props. |
| `name` | PropTypes.string | - | Appearance | Deprecated legacy icon name, used only when icon is not provided. |
| `size` | PropTypes.number | - | Appearance | Deprecated legacy icon size. Set size on the rendered icon instead. |
| `textColor` | PropTypes.string | - | Markup | Sets the color of the text that appears under the icon. |
| `variant` | PropTypes.oneOf(['vertical', 'horizontal']) | - | Appearance | Placement of products are vertical and horizontal. Default is vertical |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import InkDropsIcon from 'staples-ui/dist/icons/ink-drops'

<ProductHighlight
  icon={<InkDropsIcon color="color_black"size={52}/>}
  textColor="color_black"
  highlight={['Output type','Black & White']}
  variant="vertical"
 />
```
