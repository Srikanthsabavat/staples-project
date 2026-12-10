# CarouselTitle

## Import

Import directly from the component module to preserve tree shaking.

```js
import { CarouselTitle } from 'staples-ui/dist/components/OffsetCarousel/CarouselTitle'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `align` | PropTypes.oneOf(['left', 'center', 'right']) | - | Appearance | Will align the title element left, center or right. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Functionality | Should include any components (Link, Button, other) that should be placed after the text. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `direction` | PropTypes.oneOf(['row', 'column']) | - | Appearance | should the title and link/button stack in a column or sit side-by-side in a row. |
| `height` | - | - | Functionality | Send height to prevent the layout shifting. Height prop pass as a number |
| `id` | PropTypes.string | - | Markup | To customize the id |
| `size` | PropTypes.oneOf(['sm', 'lg']) | - | Appearance | The title text can be either sm or lg. |
| `text` | PropTypes.string | - | Appearance | The title text that will be placed in an h2. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Button } from 'staples-ui/dist/components/Button/Button'
import { Link } from 'staples-ui/dist/components/Link/Link'

<CarouselTitle
  id="CarouselTitle-story1"
  align="center"
  text="Carousel Title"
>
    <Link href="/">
      Example Link
    </Link>
    <Button size="sm">
      Example Button
    </Button>
  </CarouselTitle>
```
