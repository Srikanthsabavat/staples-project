# Breadcrumbs

Breadcrumbs is a navigational component that displays a series of linked items.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Breadcrumbs } from 'staples-ui/dist/components/Breadcrumbs/Breadcrumbs'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `backBtnOnClick` | PropTypes.func | - | Callbacks | Optional prop to add onClick callback for back button. Default is null |
| `backBtnText` | PropTypes.string | - | Appearance | Optional prop to add back button. To add back button, must pass in a non-empty string (such as "Back") |
| `backBtnURL` | PropTypes.string | - | Appearance | Optional prop to add back button custom URL. Default is empty string |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `height` | PropTypes.number | - | Appearance | Set the inline height for breadcrumbs. Height props allow numbers only |
| `id` | PropTypes.string | - | Markup | The unique id for the component that is applied to the breadcrumbs container |
| `isLastEleClickable` | PropTypes.bool | - | Appearance | The option to either display the final step in breadcrumbs as a clickable link or not. |
| `moreText` | PropTypes.string | - | Appearance | Optional prop to add more details about the breadcrumbs |
| `moreTextURL` | PropTypes.string | - | Appearance | Optional prop to add more text custom URL. Default is empty string |
| `onClick` | PropTypes.func | - | Callbacks | Fires when breadcrumb item is clicked |
| `routes` | PropTypes.arrayOf(PropTypes.object) | - | Markup | An array that provides the link and title for the breadcrumb items |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Breadcrumbs
  routes={links}
  backBtnText=""
  moreText=""
 />
```
