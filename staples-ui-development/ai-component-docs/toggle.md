# Toggle

Toggle is a control that is used to quickly switch between two possible states. It is a compound component and it has 2 sub components Button and Text.

## Required Subcomponents
- Toggle.Button (adds the controls and styling for Toggle)


## Optional Subcomponents
- Toggle.Text (text that can appear to the left or right of the toggle button depending on if this subcomponent is placed above or below the Toggle.Button subcomponent)

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Toggle } from 'staples-ui/dist/components/Toggle/Toggle'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Label used for screen readers and accessibility |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | - | - |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `disabled` | PropTypes.bool | - | Appearance | Determines whether a toggle is disabled |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `leftText` | PropTypes.string | - | Appearance | Toggle has two part, it represent the leftText prop of square variant |
| `onChange` | PropTypes.func | - | Callbacks | Use this prop for formik. Fires when Toggle is either checked or unchecked. Parameters sent with callback (e, isChecked) <br> When left toggle is selected, onSelected should provide "false" <br> When right toggle is selected, onChange should provide "true" |
| `onSelected` | PropTypes.func | - | Callbacks | Fires when Toggle is either checked or unchecked. Parameters sent with callback (isChecked) <br> When left toggle is selected, onSelected should provide "false" <br> When right toggle is selected, onSelected should provide "true" |
| `rightText` | PropTypes.string | - | Appearance | Toggle has two part, it represent the righText prop of square variant |
| `selected` | PropTypes.bool | - | Dynamic Options | Determines whether a toggle defaults to on or off for initial state |
| `size` | PropTypes.oneOf(['md', 'sm']) | - | Appearance | Determines the size of the toggle to use. Currently, there are only two sizes: md and sm |
| `variant` | PropTypes.oneOf(['round', 'square']) | - | Appearance | Toggle has two variants round and square, Default is round |
| `withIcon` | PropTypes.bool | - | Appearance | Toggle has icon in square variant, default value true |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Toggle leftText="Personal" rightText="Shared" ariaLabel="toggle">
    <Toggle.Button />
    <Toggle.Text>
      text
    </Toggle.Text>
  </Toggle>
```
