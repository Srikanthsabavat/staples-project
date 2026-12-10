# Carousel

Carousel for responsive width content such as product tiles or images. Please specify the number of tiles per breakpoint.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Carousel } from 'staples-ui/dist/components/OffsetCarousel/Carousel'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaName` | PropTypes.string | - | - | - |
| `arrowPosition` | PropTypes.oneOf(['out', 'half', 'in']) | - | Appearance | One of three options (in, half, and out) that describe the position of the arrow in terms of the carousel viewport container. Defaults to out, i.e. the arrows are positioning outside the container. |
| `arrowSize` | PropTypes.oneOf(['sm', 'lg']) | - | Appearance | Arrow controls can either be sm or lg. Default is lg. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Functionality | The array of carousel tiles. These tiles should NOT have fixed width, the carousel will determine the width in order to fit the number of tiles specified. Tiles should NOT have any margin, the gap between the tiles is determined by the gap prop. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `dynamicLoad` | PropTypes.bool | - | Functionality | Determines whether the tiles are dynamically fetched. This prop should NOT be used together with "lazyLoad" prop. Use the onArrowClick page number and total loaded pages, or the third argument, to load more items when users reach the last loaded page. |
| `enableScroll` | PropTypes.bool | - | Functionality | Enables scroll for the carousel if set to true. |
| `gap` | PropTypes.number | - | Appearance | Gap in pixels between the tiles. |
| `height` | PropTypes.number | - | Functionality | Send height to prevent the layout shifting. Height prop pass as a number |
| `id` | PropTypes.string | - | Markup | The unique id for the component |
| `isArrowDisabled` | PropTypes.bool | - | Appearance | Disables the arrow buttons if set to true. |
| `lazyLoad` | PropTypes.bool | - | Functionality | Determines whether the content of the tile should be lazyloaded. This prop should NOT be used together with "dynamicLoad" prop |
| `moveToPage` | PropTypes.number | - | Appearance | Take numbers starting from 0 based on that number the carousel will move to that page. |
| `numTilesByBreakpoint` | PropTypes.object | - | Functionality | An object that specifies the number of tiles to show per page at each breakpoint. Object should include keys xs, sm, md and lg. |
| `onArrowClick` | PropTypes.func | - | Callback | Callback function called whenever user navigates via the arrows or dots. Receives the page number, total loaded pages, and a third boolean argument indicating whether the carousel is requesting more items. |
| `showArrows` | PropTypes.bool | - | Functionality | Send true to show arrows controls. Defaults to true. |
| `showDots` | PropTypes.bool | - | Functionality | Send true to show dots control. Defaults to false. |
| `tileMargin` | PropTypes.number | - | Appearance | Optional margin around each tile to allow for shadow hover effect on tile. Make sure that you reduce the gap amount as the tileMargin will add space between the tiles. |
| `title` | PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]) | - | Appearance | Use the CarouselTitle subcomponent here. |
| `variant` | PropTypes.oneOf(['dark', 'light']) | - | - | - |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Container } from 'staples-ui/dist/components/Grid/Grid'
import { Column } from 'staples-ui/dist/components/Grid/Grid'
import { Row } from 'staples-ui/dist/components/Grid/Grid'
import { CarouselTitle } from 'staples-ui/dist/components/OffsetCarousel/CarouselTitle'

<Container>
    <Row>
      <Column id="column1">
        <Carousel customCSS="background: white;" title={<CarouselTitle align="center" text="Carousel Title" />}
  id="Carousel-story-base"
>
          {animals.map((text, index) => <Square key={index} color={rainbow[index]}>
              {text}
            </Square>)}
        </Carousel>
      </Column>
    </Row>
  </Container>
```
