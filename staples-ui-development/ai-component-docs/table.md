# Table

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Table } from 'staples-ui/dist/components/Table/Table'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `allowShiftSelect` | PropTypes.bool | - | Appearance | To do multi select/deselect with shift + click |
| `caption` | PropTypes.string | - | ADA | Used to describe table. |
| `customSort` | PropTypes.func | - | Appearance | To provide a callback for the sort function to allow custom sort |
| `data` | PropTypes.object.isRequired | - | Appearance | The data used to fill the table. |
| `disabledRows` | PropTypes.arrayOf(PropTypes.number) | - | Appearance | To disable rows based on row index |
| `height` | PropTypes.number | - | Appearance | Determines the height of the table. |
| `isMultiSelect` | PropTypes.bool | - | Appearance | To do multiple rows selection. |
| `isStickyColumn` | PropTypes.bool | - | Appearance | Determines if the first column remains stationary on scroll. |
| `isStickyColumnRight` | PropTypes.bool | - | - | - |
| `isStickyHeader` | PropTypes.bool | - | Appearance | Determines if the header remains stationary on scroll. |
| `isToggle` | PropTypes.bool | - | Appearance | To do toggle selection |
| `moreOptions` | PropTypes.bool | - | Appearance | Allows to show the menu option(edit, delete, copy, more details). |
| `onApprove` | PropTypes.func | - | Appearance | Callback fired when the approve action is triggered for a row. |
| `onClickHandler` | PropTypes.func | - | Appearance | To do Row select event (edit, delete, copy, more details). |
| `onDecline` | PropTypes.func | - | Appearance | Callback fired when the decline action is triggered for a row. |
| `onScrollEnd` | PropTypes.func | - | Appearance | To provide a callback for listening onScrollEnd event |
| `resetRowSelection` | PropTypes.bool | - | Appearance | To reset row selection |
| `selectable` | PropTypes.bool | - | Appearance | To do single row selection |
| `selectAllCheckBoxEvent` | PropTypes.func | - | Appearance | To provide a callback for select all checkbox event |
| `showCopy` | PropTypes.bool | - | Appearance | To show the copy option |
| `showDelete` | PropTypes.bool | - | Appearance | To show the delete option |
| `showEdit` | PropTypes.bool | - | Appearance | To show the edit option |
| `showMore` | PropTypes.bool | - | Appearance | To show the more option |
| `showRowCount` | - | - | Appearance | To show the selected row count |
| `singleCheckboxEvent` | PropTypes.func | - | Appearance | To provide a callback for single checkbox selection event |
| `size` | PropTypes.oneOf(['xs', 'sm']) | - | - | - |
| `stickyRightWidth` | PropTypes.number | - | - | - |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Table
  moreOptions
  showEdit
  showDelete
  showCopy
  showMore
  height={400}
  caption="hello world"
  onScrollEnd={()=>{}}
> />
```
