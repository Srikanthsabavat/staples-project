# ProgressIndicator

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ProgressIndicator } from 'staples-ui/dist/components/ProgressIndicator/ProgressIndicator'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `currentStatusColor` | PropTypes.oneOf([undefined, 'pink', 'orange', 'blue']) | - | Appearance | Approved token color for the current status indicator. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `fontSize` | PropTypes.string | - | Appearance | Progress steps font size. |
| `height` | PropTypes.number | - | Appearance | Set the inline height for ProgressIndicator. Height props allow numbers only |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `progressSteps` | PropTypes.arrayOf(PropTypes.string) | - | Appearance | Sets the number of steps from the indices of the array using the values as the strings for the steps. |
| `selectedStep` | function (props, propName, componentName) { const value = props[propName] if (!props.progressSteps \|\| props.progressSteps.length === 0) return if (!Number.isInteger(value) \|\| value < 1 \|\| value > props.progressSteps.length + 1) { return new Error( `Invalid prop '${propName}' supplied to '${componentName}'. It must be an integer between 1 and ${props.progressSteps.length + 1}.` ) } } | - | Appearance | Sets the current step. Set this to one more than the number of progress steps to mark every step completed. |
| `version` | PropTypes.oneOf([1, 2]) | - | Appearance | Style variant. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<ProgressIndicator
  progressSteps={['Step 1','Step 2','Step 3','Step 4','Step 5']}
  selectedStep={3}
  version={1}
  currentStatusColor={undefined}
  customCSS=""
  id=""
>
  ProgressIndicator Example
</ProgressIndicator>
```
