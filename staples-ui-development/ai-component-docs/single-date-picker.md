# SingleDatePicker

The Date Picker component is a component that contain a DateInputs and a Calendar popover to allow users to enter or select a date.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { SingleDatePicker } from 'staples-ui/dist/components/DatePicker/SingleDatePicker'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `align` | PropTypes.oneOf(['left', 'right']) | - | Appearance | Aligns the calendar dropdown either from the left or the right of the single date picker button. Default is left. |
| `blackoutDates` | PropTypes.arrayOf(Date) | - | Behavior | Disables dates in the component. Consumes an array of date objects. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `defaultDate` | PropTypes.instanceOf(Date) | - | Behavior | Sets the date in the component. |
| `deliveryIcon` | PropTypes.string | - | Deprecated | Deprecated. Use icon with a direct icon component instead. |
| `dropdownDirection` | PropTypes.oneOf(['auto', 'down', 'up']) | - | Behavior | Sets the calendar dropdown direction for the component. Default is auto. |
| `errorMessage` | PropTypes.string | - | Appearance | This is the error message that is displayed. |
| `icon` | PropTypes.elementType | - | Appearance | Direct icon component for a delivery date picker. The component controls its size and color. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `isCenter` | PropTypes.bool | - | - | - |
| `lastDeliveryDate` | PropTypes.instanceOf(Date) | - | Behavior | Sets the last date in the component. When singleDatePickerType is delivery. |
| `locale` | PropTypes.oneOf(['en_US']) | - | Appearance | Sets the language of the component. |
| `maxDate` | PropTypes.instanceOf(Date) | - | Behavior | Date object that specifies the maximum viewable date. Default is two years in the future starting from todays date. |
| `minDate` | PropTypes.instanceOf(Date) | - | Behavior | Date object that specifies the minimum viewable date. Default is two years prior to todays date. |
| `onSelect` | PropTypes.func | - | Callbacks | Returns the selected dates |
| `primaryText` | PropTypes.string | - | Appearance | Sets the second part of the first line of text in the Delivery button. Title should be used for first half of text. Leave this as empty string if a date is desired for this section. |
| `renderTrigger` | PropTypes.func | - | Appearance | Custom element call back function, the call back will contain an object with internal functions you can use to create your own trigger element:         renderTrigger({           onClick: () => handleOpen(true),           onFocus: () => handleOpen(true),           onChange: (e) => handleChange(e),           onBlur: (e) => handleOnBlurChange(e),           onKeyDown: (e) => handleKeyPress(e)         }) |
| `secondaryText` | PropTypes.string | - | Appearance | Sets the second line of text in the Delivery button. For just text, lastDeliveryDate should be null. |
| `selectOnBlur` | PropTypes.bool | - | Callbacks | Calendar |
| `singleDatePickerType` | PropTypes.oneOf(['standard', 'delivery']) | - | Markup | DatePicker types like standard, and delivery (ARS) |
| `size` | PropTypes.oneOf(['sm', 'lg', 'xs']) | - | Appearance | Sets the width of the calendar. |
| `textDisplay` | PropTypes.oneOf(['disabled', 'enabled', 'partial']) | - | Appearance | Determines whether the Delivery button is fully disabled, disabled but with some of the text enabled, or fully enabled. Options are enabled, disabled, or partial |
| `title` | PropTypes.string | - | Appearance | Sets the title for the component. For the Delivery component, this is the first line of the primary text in the button. |
| `warningMessage` | PropTypes.string | - | Appearance | This is the warning message that is displayed. When singleDatePickerType is delivery. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<SingleDatePicker> />
```
