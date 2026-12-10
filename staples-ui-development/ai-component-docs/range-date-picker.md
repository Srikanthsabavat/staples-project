# RangeDatePicker

The Range Date Picker component is a component that contain two DateInputs and a RangeCalendar popover to allow users to enter or select a date range.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { RangeDatePicker } from 'staples-ui/dist/components/DatePicker/RangeDatePicker'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `dateFrom` | PropTypes.instanceOf(Date) | - | Bahavior | Sets the from date in the component. |
| `dateTo` | PropTypes.instanceOf(Date) | - | Bahavior | Sets the to date in the component. |
| `disable` | PropTypes.object | - | Appearance | Disables the to and from input fields using an object with boolean values. Default is {from: false, to: false}. |
| `errorMessage` | PropTypes.string | - | Appearance | This is the error message that is displayed. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `locale` | PropTypes.oneOf(['en_US']) | - | Appearance | Sets the language of the component. |
| `maxDate` | PropTypes.instanceOf(Date) | - | Behavior | Date object that specifies the maximum viewable date. Default is two years in the future starting from todays date. |
| `minDate` | PropTypes.instanceOf(Date) | - | Behavior | Date object that specifies the minimum viewable date. Default is two years prior to todays date. |
| `onSelect` | PropTypes.func | - | Callbacks | Returns the selected dates |
| `showPresets` | PropTypes.bool | - | Appearance | Hide presets on date range picker. Set as false to hide |
| `size` | PropTypes.oneOf(['sm', 'lg', 'xs']).isRequired | - | Appearance | Sets the size of the component. See additional stories for examples. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<RangeDatePicker> />
```
