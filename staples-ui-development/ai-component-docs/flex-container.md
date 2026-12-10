# FlexContainer

## Import

Import directly from the component module to preserve tree shaking.

```js
import { FlexContainer } from 'staples-ui/dist/components/FlexContainer/FlexContainer'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Functionality | The content of the component |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `horizontal` | PropTypes.oneOf(['left', 'center', 'right', 'space-evenly', 'space-between']) | - | Functionality | horizontal positioning of flex child elements |
| `id` | PropTypes.string | - | Markup | The unique id for the component |
| `vertical` | PropTypes.oneOf(['start', 'center', 'end']) | - | Functionality | vertical positioning of flex child elements |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<FlexContainer
  id="FlexContainer-story"
>
    <Square color="color_pink_200" />
    <Square color="color_green_200" />
    <Square size={60} />
  </FlexContainer>
```
