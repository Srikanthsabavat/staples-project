# Logo

> **Deprecated:** This registry-backed component loads every logo. Import the individual logo module instead, such as `import ApplePayLogo from 'staples-ui/dist/icons/logos/apple-pay'`.

Logos are SVG based icons that are not square. Also known as Oversize Icons.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Logo } from 'staples-ui/dist/components/Icon/Logo'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `color` | PropTypes.string | - | Appearance | Sets the color of the component. |
| `customCSS` | - | - | Markup | To customize the css properties |
| `disabled` | PropTypes.bool | - | Appearance | Shows a grayed-out version of the icon. |
| `height` | PropTypes.number | - | Appearance | The height in pixels (do not include units). If height is specified, the logo will determine its own width based on its natural aspect ratio, please include width OR height, not both. |
| `id` | - | - | Markup | The unique id for the component. |
| `name` | PropTypes.string.isRequired | - | Deprecated | Deprecated legacy logo name. Import the corresponding direct logo module instead. |
| `width` | PropTypes.number | - | Appearance | The width in pixels (do not include units). If width is specified, the logo will determine its own height based on its natural aspect ratio, please include width OR height, not both. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import StaplesLogo from 'staples-ui/dist/icons/logos/staples-logo'

<StaplesLogo
  id="LogoStory"
  color="color_navy_600"
  height={50}
 />
```
