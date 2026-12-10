# Thumbnails

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Thumbnails } from 'staples-ui/dist/components/Thumbnails/Thumbnails'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Functionality | Image nodes for the thumbnails. Existing alt text is used in the selection control name. Controls support Tab, Enter, and Space and announce the selected state without requiring new props. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component |
| `layers` | PropTypes.oneOf([1, 2, 3]) | - | Functionality | The number of layers will be the amount of rows or columns of thumbnails shown. May be 1, 2 or 3 layers. May be horizontal or vertical layers. |
| `onSelect` | PropTypes.func | - | Functionality | Callback when a new thumbnail is selected including the index of the selection. |
| `orientation` | PropTypes.oneOf(['portrait', 'landscape']) | - | Functionality | The orientation of the thumbnails can be portrait or landscape. |
| `thumbHeight` | PropTypes.number | - | Functionality | The static height of the individual thumbnail, defaults to 90. |
| `thumbWidth` | PropTypes.number | - | Functionality | The static width of the individual thumbnail, defaults to 90. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Thumbnails
  layers={3}
  id="Thumbnails-story"
>
    <img alt="text" src={thumb1} />
    <img alt="text" src={thumb2} />
    <img alt="text" src={thumb3} />
    <img alt="text" src={thumb4} />
    <img alt="text" src={thumb5} />
    <img alt="text" src={thumb6} />
    <img alt="text" src={thumb1} />
    <img alt="text" src={thumb2} />
    <img alt="text" src={thumb3} />
    <img alt="text" src={thumb4} />
    <img alt="text" src={thumb5} />
    <img alt="text" src={thumb6} />
  </Thumbnails>
```
