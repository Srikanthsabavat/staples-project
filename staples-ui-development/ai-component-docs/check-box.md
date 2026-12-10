# CheckBox

A checkbox is an element of the graphical user interface (GUI) which allows a user to select or deselect.
A checkbox button is custom component that is available in two variant "dark" and "light".

## Import

Import directly from the component module to preserve tree shaking.

```js
import { CheckBox } from 'staples-ui/dist/components/CheckBox/CheckBox'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | Attributes | It represent ariaLabel of checkbox |
| `className` | PropTypes.string | - | DEPRECATED | Please use customCSS. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `customLabelCSS` | PropTypes.string | - | Markup | To customize the label css properties. For Example: font-size: 5px |
| `disabled` | PropTypes.bool | - | Props | Boolean. Pass it to true to make a checkbox disable. |
| `error` | PropTypes.bool | - | Appearance | It represent error and color is red |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `isChecked` | PropTypes.bool | - | Props | The property checked sets the check box checked on page load |
| `isRequired` | PropTypes.bool | - | Appearance | isRequired for checkbox |
| `label` | PropTypes.string | - | Props | A string. Displays the text for checkbox |
| `name` | PropTypes.string | - | Props | Name prop for checkbox |
| `onChange` | PropTypes.func | - | Callback Handler | Call back function gets called upon select/un select of checkbox with params "event", bool, name. True when checkbox got selected otherwise false. |
| `size` | PropTypes.oneOf(['lg', 'sm']) | - | Appearance | Default value is lg, it change the size of text |
| `tabIndex` | PropTypes.number | - | Attributes | Default tabIndex is 0. |
| `variant` | PropTypes.oneOf(['light', 'dark']) | - | Appearance | Default variant is light, which is change the background |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<CheckBox label="Unchecked"
  size="lg"
  label="Unchecked"
  id=""
  ariaLabel=""
  tabIndex={0}
  variant="light"
 name="Unchecked" />
```
