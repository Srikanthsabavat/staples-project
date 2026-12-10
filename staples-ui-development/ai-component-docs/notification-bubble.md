# NotificationBubble

Notification bubble component can show content inside it. It is available in four variants "info", "failure", "success" and "warning".

## Import

Import directly from the component module to preserve tree shaking.

```js
import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]) | - | Appearance | text and/or icon content of notification bubble |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `isAnimate` | PropTypes.bool | - | Appearance | When user needs slide animation. Default isAnimate prop is false |
| `isCustomIcon` | PropTypes.bool | - | Appearance | When user needs custom icon then pass isCustomIcon true. Default icon will not work |
| `maxWidth` | PropTypes.bool | - | Appearance | set maxwidth prop if needed |
| `noBorder` | PropTypes.bool | - | Markup | To remove the border around the notification bubble |
| `onClose` | PropTypes.func | - | Callbacks | callback function on close of button |
| `showCloseBtn` | PropTypes.bool | - | Appearance | show close button if needed |
| `textColor` | PropTypes.string | - | Appearance | using textColor props. change the text color of notification bubble |
| `textSize` | PropTypes.oneOf(['lg', 'md']) | - | Appearance | set textSize md or lg |
| `variant` | PropTypes.oneOf(['info', 'success', 'warning', 'failure']) .isRequired | - | Appearance | notification bubble variant can be success, failure, info & warning |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<NotificationBubble variant="success" {...rest} isAnimate>
      Notification Example
    </NotificationBubble>
```
