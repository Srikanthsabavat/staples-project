# HeroCarousel

The Hero carousel animates through a series of images as a carousel. The timer shows the duration of each image being shown. The slides will begin at the first slide once the end is reached.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { HeroCarousel } from 'staples-ui/dist/components/HeroCarousel/HeroCarousel'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]).isRequired | - | Markup | The tile content to be displayed in the hero banner |
| `className` | PropTypes.string | - | DEPRECATED | Please use customCSS. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `height` | PropTypes.oneOfType([ PropTypes.number, PropTypes.string, ]) | - | Functionality | Send height to prevent the layout shifting. Height prop pass as a number. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `lazyLoad` | PropTypes.bool | - | Dynamic options | The tile content to be displayed in the hero banner |
| `showArrows` | PropTypes.bool | - | Dynamic options | Determines whether arrows should be shown or not in Carousel. Defaults to true. |
| `size` | PropTypes.oneOf(['sm', 'lg']) | - | DEPRECATED | Changes appearance of timer and arrows of component. |
| `slideCallback` | PropTypes.func | - | Callbacks | Callback function for when a slide transition has completed. Returns the index of the tile that has just completed. Default is empty function. |
| `timerAction` | PropTypes.bool | - | Dynamic options | Should animation play. |
| `transitionDelay` | PropTypes.number | - | Dynamic options | Determines the length of time between slide transitions in ms. Defaults to 5000. |
| `type` | PropTypes.oneOf(['standard', '7030']) | - | Appearance | Determines whether hero is the standard hero size or the 70/30 hero size. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<HeroCarousel
  timerAction
>
    {imgItems.map((item, i) => <img src={item.url} alt={item.alt} key={`${i}-img`} />)}
  </HeroCarousel>
```
