# SubSearch

## Import

Import directly from the component module to preserve tree shaking.

```js
import { SubSearch } from 'staples-ui/dist/components/SubSearch/SubSearch'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Aria label for field. Default is empty string. |
| `autoResults` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.object), PropTypes.arrayOf(PropTypes.string), ]) | - | Appearance | List of search results to show. This can come in the form of either an array of strings (i.e., ["Paper", "Pens", "Ink"]) or an array of objects ( i.e., [{text: "Paper", id: "748392"}, {text: "Ink", id: "890329"}]) NOTE: if using array of objects, it is required to use text and id as keys. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `errorMsg` | PropTypes.string | - | Appearance | errorMsg for SubSearch |
| `handleChange` | PropTypes.func | - | Callbacks | Callback fires onchange of text input value. Parameters sent with callback (event, item) |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `inputType` | PropTypes.oneOf(['text', 'number']) | - | Behavior | It accepts text or number, accepts only numeric upon selecting number |
| `maxLength` | PropTypes.number | - | Behavior | Restricts number of charcters allowed to maxLength. |
| `onClearInput` | PropTypes.func | - | Callbacks | Callback fires onClick of close icon. Parameters sent with callback (event, item) |
| `onFilter` | PropTypes.func | - | Callbacks | Callback fires when user types and items get filtered. Parameters sent with callback (filteredList) |
| `onSearch` | PropTypes.func | - | Callbacks | Callback fires when the search icon is clicked or Enter is pressed without a highlighted result. Parameters sent with callback: (event, searchValue). |
| `onSelect` | PropTypes.func | - | Callbacks | Callback fires when a result is clicked or a highlighted result is selected with Enter. Parameters sent with callback: (event, item). |
| `placeHolder` | PropTypes.string | - | Appearance | The placeholder attribute specifies a short hint that describes the expected value of an input field. |
| `resetInput` | PropTypes.bool | - | Behavior | To reset the value of a subsearch component |
| `showDropdown` | PropTypes.bool | - | Behavior | Determines whether the dropdown should be shown when results are filtered. Defaults to true. |
| `size` | PropTypes.oneOf(['sm', 'md']) | - | Appearance | There are two sizes sm and md of subsearch. Default is md |
| `textValue` | PropTypes.string | - | Appearance | Text Value for search input. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<StyledContainer>
    <SubSearch autoResults={results} placeHolder="Placeholder text" />
  </StyledContainer>
```
