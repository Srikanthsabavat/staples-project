# Filter

A filter component is an element of the graphical user interface (GUI) which allows a user to select a items from a predefined list of options.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Filter } from 'staples-ui/dist/components/Filter/Filter'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Accessible name for the filter, overriding its visible title or label. |
| `behaviour` | PropTypes.oneOf(['hover', 'onClick']) | - | Appearance | Sets the behaviour for Filter component |
| `children` | PropTypes.node | - | Markup | Pass any node or component when needed |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `disabled` | PropTypes.bool | - | Props | Pass disabled for disabled the filter |
| `dropdownId` | PropTypes.string | - | ADA | For adding custom aria controls. |
| `dropdownWidth` | PropTypes.oneOf(['content', 'trigger']) | - | Appearance | Controls the dropdown width. content sizes to the dropdown content, while trigger makes the dropdown at least as wide as the trigger. |
| `errorMsg` | PropTypes.string | - | Props | Displays an error message below the filter |
| `fillWidth` | PropTypes.bool | - | Appearance | Makes the filter fill the available width of its container |
| `filterAlign` | PropTypes.oneOf(['left', 'right']) | - | Appearance | allows dropdown content to be aligned to the right or left. |
| `filterPosition` | PropTypes.oneOf(['bottom', 'top']) | - | Appearance | Optional string to manually position the filter dropdown menu. It takes two 2 possible values: bottom, top. Default is empty string (the dropdown menu will automatically adjust on its own based on viewport) |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `isOpen` | PropTypes.bool | - | State Control | Boolean to force the open state |
| `isRequired` | PropTypes.bool | - | Props | Displays an asterisk next to the label |
| `label` | PropTypes.string | - | Props | Pass string for filter label |
| `labelColor` | PropTypes.string | - | Appearance | set color for label. Default color is black |
| `onClose` | PropTypes.func | - | Callbacks | Call back function when filter closes |
| `size` | PropTypes.oneOf(['sm', 'md']) | - | Appearance | Possible values are sm and md. Default value is md, it change the size of filter. |
| `title` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Props | Pass text for showing filter title |
| `titleIcon` | PropTypes.element | - | Props | Rendered direct icon element on the left of the title. Takes precedence over titleIconProps. |
| `titleIconProps` | PropTypes.object | - | Props | Deprecated legacy icon props. Use titleIcon instead. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { CheckBox } from 'staples-ui/dist/components/CheckBox/CheckBox'
import { Row } from 'staples-ui/dist/components/Grid/Grid'

<Row>
    <SmallContainer>
      <Filter title={<div style={args.dropdownWidth ? {
      width: '900px'
    } : {}}>
          Filter Label
        </div>}>
        <CheckBox label="Unchecked" />
        <CheckBox label="Disabled" disabled />
        <CheckBox label="Checked" checked />
      </Filter>
    </SmallContainer>
    <Filter {...args} filterAlign="right" title="Right Aligned">
      <CheckBox label="Unchecked" />
      <CheckBox label="Disabled" disabled />
      <CheckBox label="Checked" checked />
    </Filter>
  </Row>
```
