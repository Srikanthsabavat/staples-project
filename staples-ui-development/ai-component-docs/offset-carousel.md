# OffsetCarousel

Fixed content carousel used for overflowing content where each tile is a fixed width, or varies in width. For responsive width content use the Carousel.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { OffsetCarousel } from 'staples-ui/dist/components/OffsetCarousel/OffsetCarousel'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `allowRightArrowClick` | PropTypes.bool | - | Appearance | Callback function called only for the right arrows |
| `ariaName` | PropTypes.string | - | ADA | The aria-label attribute for the carousel. |
| `arrowPosition` | PropTypes.oneOf(['out', 'half', 'in']) | - | Appearance | One of three options (in, half, and out) that describe the position of the arrow in terms of the carousel viewport container. Defaults to out, i.e. the arrows are positioning outside the container. |
| `arrowSize` | PropTypes.oneOf(['sm', 'lg']) | - | Appearance | Arrow controls can either be sm or lg. Default is lg. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Functionality | The content of the component |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `disablePartiallyVisibleTiles` | PropTypes.bool | - | Functionality | Disables focus and pointer interaction for partially visible tiles. |
| `dynamicLoad` | PropTypes.bool | - | Functionality | Keeps the right arrow enabled at the end of the carousel so consumers can dynamically fetch more tiles. Use the onArrowClick page number and total loaded pages, or the third argument, to load more items when users reach the last loaded page. |
| `enableScroll` | PropTypes.bool | - | Functionality | Enables scroll for the offset carousel if set to true. |
| `focusable` | PropTypes.bool | - | ADA | Make Carousel tile focusable or not. By default it's true |
| `gap` | PropTypes.number | - | Appearance | The pixel amount of the gap between the tiles. |
| `height` | PropTypes.number | - | Functionality | Send height to prevent the layout shifting. Height prop pass as a number |
| `id` | PropTypes.string | - | Markup | To customize the id |
| `isArrowDisabled` | PropTypes.bool | - | Appearance | Disables the arrow buttons if set to true. |
| `isTabContent` | PropTypes.bool | - | Appearance | To show tab content |
| `moveToPage` | PropTypes.number | - | Appearance | Take numbers starting from 0 based on that number the carousel will move to that page. |
| `onArrowClick` | PropTypes.func | - | Callback | Callback function called whenever user navigates via the arrows or swipe. Receives the page number, total loaded pages, and a third boolean argument indicating whether the carousel is requesting more items. |
| `pageWidth` | PropTypes.number | - | Functionality | Use this prop when you want to control the page size of the rotation of the carousel. The carousel page will be the size of the container if no width is specified. This could force the carousel to show one card at a time, for example, if set the width of the card plus the gap between the cards. This should be a number of pixels (do not include units). |
| `repeatWidth` | PropTypes.number | - | Functionality | Use this prop when you want to control how much of each page should be repeated on every rotation of the carousel. The carousel will show on the second page the set pixel amount repeated from the first page. ** CANNOT be used with pageWidth. ** Use only one of these props or none. This can be used to ensure that the content on the end of the carousel page can be repeated so no card is obscurred. This should be a number of pixels (do not include units). |
| `showArrows` | PropTypes.bool | - | Functionality | Send true to show arrows controls. Defaults to true. |
| `showDots` | PropTypes.bool | - | Functionality | Send true to show dots control. Defaults to false. |
| `title` | PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]) | - | Appearance | Use the CarouselTitle subcomponent here. |
| `variant` | PropTypes.oneOf(['light', 'dark']) | - | Appearance | The color variant of the button (chevron), either light or dark. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<OffsetCarousel
  customCSS=""
  id="OffsetCarousel-story1"
>
    {squares.map((width, index) => <Square key={index} width={width} color={rainbow[index]}>
        {getTileLabel(index, width)}
      </Square>)}
  </OffsetCarousel>
```
