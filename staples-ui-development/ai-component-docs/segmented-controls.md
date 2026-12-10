# SegmentedControls

## Import

Import directly from the component module to preserve tree shaking.

```js
import SegmentedControls from 'staples-ui/dist/components/SegmentedControls/SegmentedControls'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `isStacked` | PropTypes.bool | - | - | - |
| `items` | PropTypes.arrayOf( PropTypes.shape({ icon: PropTypes.node, label: PropTypes.string.isRequired, subLabel: PropTypes.string, }) ).isRequired | - | - | Array of SegmentedControls items with icon, label and optional subLabel |
| `onSelect` | PropTypes.func | - | Callbacks | Callback occurs when a SegmentedControls is clicked. |
| `responsiveWidth` | PropTypes.bool | - | - | Allow the width of the button to hug the content. |
| `selectedIndex` | PropTypes.number | - | - | Passes index of selected SegmentedControls |
| `size` | PropTypes.string | - | - | Size of the screen, can be "xs" for extra small or "lg" for large |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<SegmentedControls> />
```
