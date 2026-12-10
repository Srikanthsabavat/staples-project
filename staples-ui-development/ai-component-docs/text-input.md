# TextInput

TextInput component is the input element with 2 variants text or number, It can be used as standalone component as well as in Formik.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { TextInput } from 'staples-ui/dist/components/TextInput/TextInput'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `allowNewEntry` | PropTypes.bool | - | Behavior | For use with typeahead; use if allowing users to add a new entry when they type in a value not included in the typeahead list. Default is false. |
| `ariaLabel` | PropTypes.string | - | ADA | Aria label for field. Default is empty string. |
| `autoCompleteValue` | PropTypes.oneOf(['on', 'off']) | - | Markup | on: The browser may automatically complete entries. off: The browser may not automatically complete entries. |
| `callbackFnOnEdit` | PropTypes.func | - | Callbacks | callback function for edit link |
| `charLimit` | PropTypes.shape({ maxCharText: PropTypes.string, remainingCharText: PropTypes.string, limit: PropTypes.number, }) | - | Appearance | (Object) Help text to show maximum characters allowed in the field, update the leftover characters as user typles. |
| `clearInput` | PropTypes.func | - | Callbacks | Callback fires onClick of close icon. Parameters sent with callback (event, item) |
| `convertToUppercase` | PropTypes.bool | - | Appearance | it will convert text into uppercase |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `disabled` | PropTypes.bool | - | Appearance | disabled state of the TextInput |
| `errorMsg` | PropTypes.string | - | Appearance | errorMsg for TextInput |
| `haveFSClass` | PropTypes.bool | - | Markup | If true it applies "fs-exclude" className, default valie is false. |
| `hint` | PropTypes.string | - | Appearance | Hint text to display below the field |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `isDecimal` | PropTypes.bool | - | Appearance | isDecimal is a boolean prop for few fields type like number if you are passing isDecimal true then you can able to type decimal value if false then decimal will be replace with next value |
| `isMask` | PropTypes.bool | - | Appearance | Hide view icon for input type password (i.e., when using for security code) |
| `isRequired` | PropTypes.bool | - | Appearance | isRequired for TextInput |
| `keyDownHandler` | PropTypes.func | - | Callbacks | callback function on keyDown of TextInput |
| `label` | PropTypes.string | - | Appearance | label for TextInput |
| `labelBGColor` | PropTypes.string | - | Appearance | Change label background for Label |
| `maxLength` | PropTypes.number | - | State Control | maxLength for TextInput |
| `minLength` | PropTypes.number | - | State Control | Minum length for TextInput |
| `multilineLabel` | - | - | Appearance | Allow Multiline label for TextInput |
| `multiple` | PropTypes.bool | - | Appearance | For typeahead use. Enables multiple entry selection. Default is false. |
| `name` | PropTypes.string | - | Appearance | name for TextInput |
| `noSpaces` | PropTypes.bool | - | Appearance | if noSpaces for TextInput, it will trim the value |
| `onBlur` | PropTypes.func | - | Callbacks | callback fires onBlur. Parameters sent with callback (this, event, value). |
| `onChange` | PropTypes.func | - | Callbacks | callback fires onChange method |
| `onDelete` | PropTypes.func | - | Callbacks | Callback fires when deleting the piles in multiselect. Parameters sent with callback (item) on click, (event, item). |
| `onFilter` | PropTypes.func | - | Callbacks | For typeahead use. Callback fires when a character is typed and returns the new filtered list. |
| `onFocus` | PropTypes.func | - | Callbacks | callback fires it calls only focus method |
| `onSearch` | PropTypes.func | - | - | - |
| `onSelect` | PropTypes.func | - | Callbacks | Callback fires when a list item is clicked or a highlighted typeahead option is selected with Enter. Parameters sent with callback: (event, item). |
| `options` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.arrayOf( PropTypes.shape({ value: PropTypes.string, text: PropTypes.any, optionHTML: PropTypes.any, }) ), ]) | - | Appearance | List of search results to show. This can come in the form of either an array of strings (i.e., ["Paper", "Pens", "Ink"]) or an array of objects ( i.e., [{text: "Paper", id: "748392"}, {text: "Ink", id: "890329"}]) NOTE: if using array of objects, it is required to use text and id as keys. |
| `placeholder` | PropTypes.string | - | Appearance | placeholder for TextInput |
| `resetInput` | PropTypes.bool | - | Behavior | To reset the value of a subsearch component |
| `roundedValue` | PropTypes.bool | - | Appearance | Decimal value gets updated to their nearest integer number. Default is false |
| `searchClickHandler` | PropTypes.func | - | - | - |
| `showCloseBtn` | PropTypes.bool | - | Appearance | showCloseBtn props true. close icon will appear |
| `showDropdown` | PropTypes.bool | - | Appearance | For typeahead use. Determines whether dropdown is shown; default is true. |
| `showEdit` | PropTypes.bool | - | Appearance | showEdit props true. edit icon will appear |
| `size` | PropTypes.oneOf(['sm', 'md']) | - | Appearance | There are two sizes sm and md of textinput. Default is md |
| `textInputType` | PropTypes.oneOf(['standard', 'typeAhead']) | - | Markup | textInputType are two types standard and typeAhead. Default is typeAhead |
| `type` | PropTypes.oneOf([ 'text', 'number', 'password', 'email', 'phone', 'custom', ]) | - | Appearance | value for TextInput, it can be text, number, password. If type is password then eye icon will appear |
| `typeRegex` | PropTypes.oneOfType([PropTypes.func, PropTypes.string]) | - | Appearance | A regular expression for input validation. |
| `value` | PropTypes.string | - | Appearance | value for TextInput |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<TextInputStoryDemo
  label="Input Field"
  placeholder="input field here"
  showCloseBtn
  value=""
  type="text"
  errorMsg=""
  name=""
  showEdit
 />
```
