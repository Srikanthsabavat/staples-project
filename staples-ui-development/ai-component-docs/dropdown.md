# Dropdown

The Dropdown component is a component comprised of a button and a list of menu items.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Dropdown } from 'staples-ui/dist/components/Dropdown/Dropdown'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `align` | PropTypes.oneOf(['left', 'right']) | - | Appearance | Align the dropdown content to the left or right side |
| `ariaLabel` | PropTypes.string | - | ADA | Aria label for field. Default is empty string. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `defaultValue` | PropTypes.oneOfType([PropTypes.string, PropTypes.number]) | - | Dynamic Options | Default value that is displayed in the dropdown button and in the dropdown list on load |
| `deliveryIcon` | PropTypes.string | - | Deprecated | Deprecated. Use icon with a direct icon component instead. |
| `disabled` | PropTypes.bool | - | Appearance | Determines whether a dropdown button is disabled |
| `dropdownDirection` | PropTypes.string | - | Dynamic Options | Position that the dropdown menu will appear when opened. Can be specified either up, down, or auto (auto will calculate up or down based on available space) |
| `dropdownHeight` | PropTypes.string | - | Dynamic Options | Height of the dropdown menu when open |
| `dropDownType` | PropTypes.oneOf(['standard', 'typeAhead', 'delivery']) | - | Markup | Dropdown types like standard, typeAhead, and delivery (ARS) |
| `errorMsg` | PropTypes.string | - | Appearance | Shows an error message, decorates the component in red to indicate an error. |
| `height` | PropTypes.string | - | Dynamic Options | Height of dropdown button. Default height is 46px |
| `icon` | PropTypes.elementType | - | Appearance | Direct icon component for a delivery dropdown. The Dropdown controls its size and color. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `inLineLabel` | - | - | Dynamic Options | To get the label inline with the dropdown rather than on the top |
| `isDefaultLoad` | PropTypes.bool | - | Markup | Default value rendering on load. default value true. |
| `isRequired` | PropTypes.bool | - | Appearance | Marks dropdown as required field. |
| `issortDropdown` | PropTypes.bool | - | Dynamic Options | To get the sort dropdown styles and component variant |
| `label` | PropTypes.string | - | Appearance | Optional label that will appear on top of the dropdown button |
| `labelBGColor` | PropTypes.string | - | Appearance | Change label background for Label |
| `labelFontfamily` | PropTypes.oneOf(['motiva-light', 'motiva']) | - | Appearance | Allows us to change the Font family of the label text |
| `labelFontsize` | PropTypes.string | - | Appearance | Allows us to change the Font size of the button  label or value pass value  as a string 10px |
| `multilineLabel` | PropTypes.bool | - | Appearance | Allow Multiline label for Dropdown |
| `onChange` | PropTypes.func | - | Callbacks | Fires when an event, item is selected in the dropdown menu. Parameters sent with callback (event, item) |
| `onHoverDropdown` | PropTypes.func | - | Callbacks | A callback function that fires when the user hovers over an item in the dropdown list. Parameters sent with callback (event, item) |
| `onTypeAheadInputChange` | PropTypes.func | - | Callbacks | Fires when value in type ahead input field changes. |
| `options` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.arrayOf( PropTypes.shape({ value: PropTypes.string, text: PropTypes.any, optionHTML: PropTypes.any, ariaLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.number]), disabled: PropTypes.bool, }) ), ]) | - | Markup | List of items that will be displayed in the dropdown menu |
| `placeholder` | PropTypes.string | - | Appearance | Sets the placeholder for the dropdown component |
| `size` | PropTypes.oneOf(['sm', 'md']) | - | Appearance | There are two sizes sm and md of dropdown. Default is md |
| `width` | PropTypes.string | - | Appearance | Width of the dropdown button, which also defines the dropdown menu width. Default is 230px. |
| `withEditIcon` | - | - | Dynamic Options | To get the dropdown with edit button in the menu |
| `withoutContainer` | - | - | Dynamic Options | To get thesort dropdown or dropdown with no border |
| `withoutIcons` | - | - | Dynamic Options | To get the sort dropdown with no icon either in the button or menu |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Dropdown id="storybook-dropdown-base" {...rest} options={options} onChange={DropDownChangeValue} />
```
