# Link

Link component that should be used for any element that would otherwise use an /<a>/ tag

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Link } from 'staples-ui/dist/components/Link/Link'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Aria label for the link. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Markup | The text of the link. |
| `color` | PropTypes.oneOf(['color_blue_500', 'color_black', 'color_white', 'color_red_600']) | - | Appearance | Color of the active link. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. |
| `disabled` | PropTypes.bool | - | Functionality | Send disabled to get gray text with no anchor, routing or clickability. |
| `focusable` | PropTypes.bool | - | ADA | Link is focusable or not |
| `href` | PropTypes.string | - | Markup | URL for the link |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `onClick` | PropTypes.func | - | Callbacks | Fires when link is clicked. |
| `rel` | PropTypes.string | - | Markup | The rel attribute for the link, has no default. |
| `role` | PropTypes.oneOf(['link', 'button']) | - | ADA | Aria role for the link. |
| `size` | PropTypes.oneOf(['sm', 'md', 'lg']) | - | Appearance | The font size of the link |
| `target` | PropTypes.oneOf(['_blank', '_self']) | - | Markup | Target type for opening the link. |
| `underline` | PropTypes.bool | - | Appearance | Whether the link should have an underline (true) or only underline on hover (false). Default will show underline on hover. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<>
      <Link {...rest}>
        {children}
      </Link>
    </>
```
