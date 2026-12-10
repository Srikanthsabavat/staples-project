# Pagination

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Pagination } from 'staples-ui/dist/components/Pagination/Pagination'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `customText` | PropTypes.string | - | Appearance | Sets the text for pagination. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `itemsPerPage` | PropTypes.number.isRequired | - | Behavior | The number of items displayed per page. |
| `itemsPerPageOptions` | PropTypes.array | - | Behavior | The number of items displayed per page. If this prop is provided, itemsPerPage will be ignored |
| `onPageSelect` | PropTypes.func | - | Callbacks | Callback when a page changes. Provides the current page. |
| `showControls` | PropTypes.bool | - | Appearance | Sets visibility of pagination controls. |
| `showFastForward` | PropTypes.bool | - | Appearance | When enabled, shows First Page («) and Last Page (») buttons at the far left and right of the pagination controls. |
| `showLabel` | PropTypes.bool | - | Appearance | Sets visibility of pagination label. Default value is true |
| `showViewAll` | PropTypes.bool | - | Appearance | Sets visibility of view all link. |
| `size` | PropTypes.oneOf(['sm', 'lg']) | - | Appearance | Determines size of button for the pagination dropdown. Defaults to lg. |
| `startIndex` | PropTypes.number | - | Behavior | Sets the starting page by index. |
| `totalItems` | PropTypes.number.isRequired | - | Appearance | Sets the number of items for component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Pagination totalItems={200} itemsPerPage={10}
  itemsPerPageOptions={[]}
 />
```
