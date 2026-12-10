# LocationSearchInput

Location search component is the input element where we can search the places, It can be used as standalone component as well as in Formik.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { LocationSearchInput } from 'staples-ui/dist/components/LocationSearchInput/LocationSearchInput'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Aria label for field. Default is empty string. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. |
| `errorMsg` | PropTypes.string | - | Appearance | errorMsg for TextInput |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `isFullZipCode` | PropTypes.bool | - | Behavior | To set fully formatted zip code send as true. If postal suffix present it formats the zipcoce as '01702-4478' otherwise as '01702'. |
| `isRequired` | PropTypes.bool | - | Appearance | Field is marked as required and it gets validated when integrated with formik. |
| `label` | PropTypes.string | - | Appearance | The label that appears in the component. |
| `maxLength` | PropTypes.number | - | State Control | maxLength for TextInput |
| `name` | PropTypes.string | - | Appearance | Its name of text input |
| `onBlur` | PropTypes.func | - | Callbacks | Callback function on blur of TextInput. Parameters sent with callback (event, value). |
| `onChange` | PropTypes.func | - | Callbacks | Callback function on change of TextInput. Parameters sent with callback (null, item). |
| `onSelect` | PropTypes.func | - | Callbacks | Callback function on select of the suggested addresses |
| `placeholder` | PropTypes.string | - | Appearance | The placeholder that appears in the component. |
| `value` | PropTypes.string | - | Appearance | Its show the value of text input |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<LocationSearchInput
  id=""
  name="locationSearch"
  label="Location Search Input"
  placeholder="Search Places ..."
  maxLength={5}
 />
```
