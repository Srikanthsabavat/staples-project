# ToastBar

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ToastBar } from 'staples-ui/dist/components/ToastBar/ToastBar'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | Attributes | It represent ariaLabel of toastbar |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Appearance | Sets the text of the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `delay` | PropTypes.number | - | Behavior | Sets the delay that the component remains visible, in milliseconds. |
| `hideAnimation` | PropTypes.number | - | Behavior | Sets the animation duration that the component hide, in milliseconds. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `marginTop` | PropTypes.number | - | Appearance | we need margin from top. we can use the props |
| `onClose` | PropTypes.func | - | Callbacks | Fires on Toastbar close. |
| `secondLineMsg` | PropTypes.string | - | Appearance | Second roll of copy for messages as variant. |
| `showAnimation` | PropTypes.number | - | Behavior | Sets the animation duration that the component remains visible, in milliseconds. |
| `variant` | PropTypes.oneOf(['success', 'failure', 'warning', 'info']) | - | Appearance | Sets the style of the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<ToastBarStorySuccessDemo />
```
