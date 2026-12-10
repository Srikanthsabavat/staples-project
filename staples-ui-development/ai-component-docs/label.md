# Label

Labels can be added to other components to indicate new or other messaging.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Label } from 'staples-ui/dist/components/Label/Label'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.string.isRequired | - | Appearance | sets the label text |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `title` | PropTypes.string | - | ADA | sets the title and aria-label |
| `variant` | PropTypes.oneOf(['alert', 'info', 'danger', 'rewards']).isRequired | - | Appearance | changes display variant of label |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<div style={{
  backgroundColor: variant === 'alert' ? 'grey' : 'transparent',
  padding: variant === 'alert' ? '10px' : ''
}}>
      <Label
  variant="alert"
  title="label title"
  customCSS=""
>
        {children}
      </Label>
    </div>
```
