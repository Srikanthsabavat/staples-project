# ToggleIcon

ToggleIcon displays one of two direct child icons and switches to the other when activated. Put the default icon first, and configure each icon’s color and size directly. The name, icons, colors, and size props are deprecated compatibility paths.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ToggleIcon } from 'staples-ui/dist/components/Icon/ToggleIcon'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.arrayOf(PropTypes.node) | - | Functionality | The two icons the Toggle Icon will switch between. The default icon should come first. |
| `colors` | PropTypes.arrayOf(PropTypes.string) | - | Deprecated | Deprecated. Set color on each direct child icon instead. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `icons` | PropTypes.arrayOf(PropTypes.string) | - | Deprecated | Deprecated. Pass two direct icon elements as children instead. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `name` | PropTypes.string | - | Deprecated | Deprecated. Pass two direct icon elements as children instead. |
| `namedStates` | PropTypes.arrayOf(PropTypes.string) | - | Functionality | Array of two states, where the first string will be the default state, and the second the toggled state. Optional prop for the callback, that will provide the state of the ToggleIcon on click. For example, sending [open,close] will provide the open or close paramter to the callback. |
| `onClickHandler` | PropTypes.func | - | Functionality | The callback will fire on each click by the user and pass the current state of the icon (open/closed) as an index or a named state. Use namedStates prop to define custom states. |
| `size` | PropTypes.number | - | Deprecated | Deprecated. Set size on each direct child icon instead. When omitted, the container follows the active child size (default 40). An explicit legacy size still controls the container. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import ShipmentBoxIcon from 'staples-ui/dist/icons/shipment-box'
import ShipmentDisabledIcon from 'staples-ui/dist/icons/shipment-disabled'

<ToggleIcon
  onClickHandler={param=>{console.log(`received: ${param}`);}}
  namedStates={['ship','do not ship']}
>
    <ShipmentBoxIcon color="color_red_600" size={50} />
    <ShipmentDisabledIcon color="color_black" size={50} />
  </ToggleIcon>
```
