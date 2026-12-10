# ErrorMessage

The ErrorMessage component is a common component it is used to show error message for Input, TextArea and Formik elements. Please use ErrorMassage component with fieldNotificationType (error or waring) instead of FieldNotification

```

  <ErrorMessage>Error Message</ErrorMessage>

```

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ErrorMessage } from 'staples-ui/dist/components/ErrorMessage/ErrorMessage'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaHidden` | PropTypes.bool | - | ADA | Defaults to true, in order to skip the ADA compliance, send false in order to get the tabIndex / ADA working. Default is true. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Appearance | Text and/or icon content of Error |
| `color` | PropTypes.string | - | Appearance | Set color for Error Message. Default color is color_red_600 |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `errorRef` | PropTypes.oneOfType([ PropTypes.func, PropTypes.shape({ current: PropTypes.elementType }), ]) | - | Markup | Ref Element for Error Message |
| `fieldNotificationType` | PropTypes.oneOf(['error', 'warning']) | - | Appearance | Displays the warning/error icon. Default value is error. |
| `height` | PropTypes.number | - | Appearance | Set the inline height for Error Message. Height props allow numbers only |
| `id` | PropTypes.string | - | Markup | Add your own id as needed. |
| `size` | PropTypes.oneOf(['sm', 'md', 'lg']) | - | Appearance | Set font size for Error Message. Default size is sm |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<ErrorMessage {...rest}>
    {children}
  </ErrorMessage>
```
