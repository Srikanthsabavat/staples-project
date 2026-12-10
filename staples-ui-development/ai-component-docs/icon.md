# Icon

> **Deprecated:** This registry-backed component loads every icon. Import the individual icon module instead, such as `import AccountIcon from 'staples-ui/dist/icons/account'`.

The examples and catalog below use direct icon modules. Configure size, color, animation, and accessibility on the imported component. Use color="brand" for theme-aware brand coloring. For state changes, render the matching direct components in the existing condition. Import NumberIcon for numeric content, or StackIcons for custom layers.

The legacy Icon export and name prop remain available for existing applications. They cannot be removed until a separately planned breaking release.

The Storybook Individual Icon Import Migration page provides copyable examples and a searchable catalog for manual migrations.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Icon } from 'staples-ui/dist/components/Icon/Icon'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `animation` | PropTypes.oneOf(['spin', 'pulse', 'shake', 'bounce']) | - | Appearance | Sets the infinite animation of the icon. Defaults to null. Four possible values: spin, pulse, shake, bounce. |
| `block` | PropTypes.bool | - | Markup | Sets the css display value to either block or inline-block. |
| `children` | PropTypes.oneOfType([PropTypes.number, PropTypes.string]) | - | Appearance | For numeric icons, import NumberIcon and pass the value as children. Legacy Icon also accepts children when name is number. |
| `color` | PropTypes.string | - | Appearance | Sets the color of the component. Use brand for theme-aware brand coloring. |
| `disabled` | PropTypes.bool | - | Appearance | 25% opacity when disabled prop set as true, default is false. |
| `name` | PropTypes.string.isRequired | - | Deprecated | Deprecated compatibility prop. Import the direct module instead; the recommended example does not use name. |
| `size` | PropTypes.oneOfType([PropTypes.number, PropTypes.string]) | - | Appearance | Sets the size of the component. |
| `stopAnimation` | PropTypes.bool | - | Appearance | Stops the animation of the icon. Defaults to false. |
| `title` | PropTypes.string | - | Accessibility | Provides an accessible label and role="img" for non-decorative icons. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import AccountIcon from 'staples-ui/dist/icons/account'

<AccountIcon
  size={40}
  block
  color="brand"
 />
```
