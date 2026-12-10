# DoubleIcon

> **Deprecated:** Import the individual direct module for a named double icon. For a custom layered icon, use `StackIcons` with direct icon modules.

Legacy named icons and custom children remain supported. StackIcons examples below show the migration path; configure each child directly and preserve its order.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { DoubleIcon } from 'staples-ui/dist/components/Icon/DoubleIcon'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `backgroundColor` | PropTypes.string | - | - | - |
| `children` | PropTypes.arrayOf(PropTypes.node) | - | Functionality | Legacy layered children. Use StackIcons for direct icon elements; later children appear above earlier ones and may have different sizes. |
| `color` | PropTypes.string | - | - | - |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `name` | PropTypes.string | - | Named Double | Deprecated. Import the corresponding direct icon module instead. |
| `size` | PropTypes.oneOfType([PropTypes.number, PropTypes.string]) | - | Named Double | Use with named doubles only. The size in pixels (do not include units). |
| `title` | PropTypes.string | - | - | - |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'
import AutorestockLogoBottomIcon from 'staples-ui/dist/icons/autorestock-logo-bottom'
import AutorestockLogoTopIcon from 'staples-ui/dist/icons/autorestock-logo-top'

<StackIcons
  id="DoubleIconStory"
>
  <AutorestockLogoTopIcon color="brand_staples_blue" size={50} />
  <AutorestockLogoBottomIcon color="color_red_600" size={42} />
</StackIcons>
```
