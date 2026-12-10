# StackIcons

Direct-import replacement for custom-child DoubleIcon usage. Layers direct icon modules without loading the legacy icon registry; child icons may use different sizes.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.node.isRequired | - | - | Direct icon elements to layer. Later children appear on top; sizes may differ. |
| `customCSS` | - | - | - | Custom CSS applied to the stack container. |
| `id` | PropTypes.string | - | - | - |
| `size` | PropTypes.oneOfType([PropTypes.number, PropTypes.string]) | - | - | Optional stack size. Defaults to the first child icon size. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import AutorestockLogoBottomIcon from 'staples-ui/dist/icons/autorestock-logo-bottom'
import AutorestockLogoTopIcon from 'staples-ui/dist/icons/autorestock-logo-top'

<StackIcons>
  <AutorestockLogoTopIcon color="brand_staples_blue" size={50} />
  <AutorestockLogoBottomIcon color="color_red_600" size={42} />
</StackIcons>
```
