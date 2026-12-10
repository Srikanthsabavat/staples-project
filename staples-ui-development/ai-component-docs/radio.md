# Radio

A radio button is an element of the graphical user interface (GUI) which allows a user to select a single item from a predefined list of options.
A radio button is custom component that is available in two variant "dark" and "light".

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Radio } from 'staples-ui/dist/components/Radio/Radio'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | Attributes | It represent ariaLabel of radio button |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `error` | - | - | Appearance | It represents error and color is red |
| `fontWeight` | PropTypes.oneOf(['normal', 'lighter', 'bold']) | - | Props | It represent the fontWeight of radio label. Default is normal. Other are lighter and bold |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `onChange` | PropTypes.func | - | Callbacks | When value needed get by call back function. Parameters sent with callback (value, index) |
| `options` | PropTypes.array.isRequired | - | Props | An array. That contains list of objects of radio buttons,send id in each options for radio buttons id |
| `orientation` | PropTypes.oneOf(['vertical', 'horizontal']) | - | Appearance | Sets the orientation of radio button group to be displayed vertically or horizontally. |
| `role` | PropTypes.string | - | Attributes | It represent role of radio button |
| `selectedValue` | PropTypes.oneOfType([PropTypes.string, PropTypes.number]) | - | Props | Used to select the radio button by default, the id of the radio, or the value of the radio button |
| `size` | PropTypes.oneOf(['lg', 'sm']) | - | Appearance | Default value is lg, the size of text |
| `tabIndex` | PropTypes.number | - | Attributes | Default tabIndex is 0. |
| `variant` | PropTypes.oneOf(['light', 'dark', 'gray']) | - | Appearance | Default variant is light, the background color |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Radio
  selectedValue={0}
  size="lg"
  ariaLabel=""
  role="radio"
  tabIndex={0}
  variant="light"
  options={[]}
  orientation="vertical"
 id="sparqId" options={[{
  value: 'Checked',
  text: 'Option 1',
  id: 0
}, {
  value: 'Disabled',
  text: 'Disabled Option',
  id: 1,
  disabled: true
}, {
  value: 'UnChecked',
  text: 'Option 2',
  id: 2
}, {
  value: 'Error',
  text: 'Error Option',
  id: 3,
  error: true
}]} />
```
