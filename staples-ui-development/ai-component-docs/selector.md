# Selector

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Selector } from 'staples-ui/dist/components/Selector/Selector'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | The custom ADA label for the selector as a whole. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `defaultIndex` | PropTypes.number | - | Functionality | The index selected by default. Default is 0 |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `onChange` | PropTypes.func | - | Callbacks | Returns index of option clicked |
| `options` | PropTypes.arrayOf(PropTypes.shape({ icon: PropTypes.elementType, label: PropTypes.string.isRequired, value: PropTypes.string, })).isRequired | - | Functionality | The array of option objects. Color options require value and label, for example { value: '#000', label: 'Black' }. Icon options require icon and label, for example { icon: ShirtIcon, label: 'Shirt' }. The legacy icon-variant value string is deprecated. Labels provide visible and accessible names. |
| `variant` | PropTypes.oneOf(['color', 'icon']) | - | Functionality | The variant of the selector, either color or icon. Default is color |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Selector options={options}
  defaultIndex={0}
  ariaLabel="color selector"
  variant="color"
  onChange={consoleChange}
  id="color-selector-example"
 />
```
