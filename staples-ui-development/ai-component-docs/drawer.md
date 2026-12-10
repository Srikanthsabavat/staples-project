# Drawer

The Drawer component is a compound component for showing the drawer modal. Use the Drawer as the parent component to all the drawer subcomponents.
  customCSS is prop to customize the css properties for subcomponents like Content, Body, Title, StickyHeader, Footer, Close etc.

  ## Required Subcomponents
   - Drawer.Trigger (wraps your button or other clickable element that should trigger the drawer opening)
   - Drawer.Content (wraps all the content subcomponents, including title, close, body, sticky header and footer)
   - Drawer.Title (heading title element inside the drawer)
   - Drawer.Body (main content area inside the drawer)


  ## Optional Subcomponents
   - Drawer.Close (used in Drawer.Title)
   - Drawer.StickyHeader (appears below title, before body content)
   - Drawer.Footer (appears below body content)


  ## Refs
  You may attach a ref to the Drawer and it will be forwarded.
  There are 3 built-in functions to call with your custom ref:

  - focus: call with `MyRef.current.focus()`
  - open: call to dynamically open drawer with `MyRef.current.open()`
  - close: call to dynamically close drawer with `MyRef.current.close()`

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Drawer } from 'staples-ui/dist/components/Drawer/Drawer'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `arialabel` | PropTypes.string | - | Appearance | set arialabel for close button icon |
| `backCallback` | PropTypes.func | - | Callbacks | Fires when the back button is used. Parameters sent with callback (event) |
| `backText` | PropTypes.string | - | Appearance | Text shown for the back link |
| `centerTitle` | PropTypes.bool | - | Dynamic Options | For center align title. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]) | - | Markup | - |
| `className` | PropTypes.string | - | DEPRECATED | Please use customCSS. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `errorOnClose` | PropTypes.func | - | Callbacks | It is used to show notification window on close button for accordion and drawer combination. |
| `focusOnClose` | PropTypes.object | - | Dynamic Options | send the node that should be focused on after the drawer closes |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `onClose` | PropTypes.func | - | Callbacks | Fires on drawer when closed. Parameters sent with callback (event) |
| `onOpen` | PropTypes.func | - | Callbacks | Fires on drawer when opened |
| `preventClose` | PropTypes.bool | - | Dynamic Options | A boolean that will not allow the drawer to close |
| `preventCloseCallback` | PropTypes.func | - | Callbacks | Fires on Drawer close when preventClose prop is true |
| `scrollBackToTop` | PropTypes.bool | - | Appearance | Set the body scroll to Top position, please pass value true. Default value is false. |
| `scrollEndCallback` | PropTypes.func | - | Callbacks | Fires when drawer content is scrolled to the end |
| `showError` | PropTypes.oneOfType([PropTypes.string, PropTypes.bool]) | - | State Control | It is used to show notification window on close button for accordion and drawer combination. |
| `side` | PropTypes.oneOf(['left', 'right', 'bottom']) | - | Appearance | The side of the page the drawer should appear |
| `size` | PropTypes.oneOf(['sm', 'md', 'lg', 'xl']) | - | Appearance | The width of the drawer. There are four possible sizes for the drawer. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<DrawerStoryDemo
  backText="Previous"
 />
```
