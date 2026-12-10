# Button

The button is an inline element with default margins. To customize spacing and appearance use the props below including className and width.

In using an Icon inside the button, the sizes should be as follows:

 * Button size <kbd>md</kbd> -> Icon size <kbd>24</kbd>
 * Button size <kbd>sm</kbd> -> Icon size <kbd>20</kbd>
 * Button size <kbd>xs</kbd> -> Icon size <kbd>16</kbd>

The icon will be colored the same as the button text. A default margin of 6px will be used between icon and text.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Button } from 'staples-ui/dist/components/Button/Button'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `asLink` | PropTypes.shape({ href: PropTypes.string.isRequired, target: PropTypes.string, rel: PropTypes.string, }) | - | Behavior | To change button as anchor tag |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]).isRequired | - | Appearance | text and/or icon content of button |
| `className` | PropTypes.string | - | DEPRECATED | Please use customCSS. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `disabled` | PropTypes.bool | - | Appearance | disabled state of the button |
| `iconOnly` | PropTypes.bool | - | Appearance | when we use icon only. we need to pass iconOnly props pass as true, it decreases padding and margin |
| `iconPosition` | PropTypes.oneOf(['left', 'right']) | - | - | - |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `label` | PropTypes.string | - | Markup | aria-label of button |
| `onClickHandler` | PropTypes.func | - | Callback | callback function on click of button or keydown space or enter |
| `onKeyDown` | PropTypes.func | - | Event | To trigger the key down event |
| `preventDefault` | PropTypes.bool | - | Event | To stop propagating the event, pass false not handled by component |
| `qtyBtn` | PropTypes.bool | - | Appearance | when we use quantity button only. we need to pass qtyBtn props pass as true, it decreases padding and margin |
| `selected` | PropTypes.bool | - | Appearance | selected state of the button. its appears in light green color |
| `size` | PropTypes.oneOf(['xs', 'sm', 'md']) | - | Appearance | there are three possible sizes for the Button |
| `textColor` | PropTypes.string | - | - | - |
| `type` | PropTypes.oneOf(['button', 'submit']) | - | Markup | used when button should submit form |
| `variant` | PropTypes.oneOf(buttonVariants) | - | Appearance | styles of the button |
| `width` | PropTypes.string | - | Appearance | width defaults to auto, or specify 100% |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Button
  size="md"
  variant="primary"
  label="This button has a custom aria label"
  id="CustomID"
  className="CustomClass"
>
  Button Example
</Button>
```
