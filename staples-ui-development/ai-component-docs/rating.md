# Rating

A rating component shows rating with label and reviews.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Rating } from 'staples-ui/dist/components/Rating/Rating'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `className` | - | - | DEPRECATED | Please use customCSS. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `emptyStarBgColor` | PropTypes.string | - | Appearance | This is  the background colour set for the Empty Star of Rating component. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `noOfReviews` | PropTypes.oneOfType([PropTypes.string, PropTypes.number]) | - | Functionality | number of reviews; can be a number or a string |
| `position` | PropTypes.oneOf(['top', 'bottom', 'left', 'right']) | - | Appearance | there are four possible position for tooltip in Rating component |
| `rating` | (props, propName, componentName) => { if (props[propName] < 0 \|\| props[propName] > 5) { return new Error( `Invalid prop \`${propName}\` supplied to` + ` \`${componentName}\`. Value must be between 0 and 5.` ) } } | - | Functionality | Send a float value for rating that has up to two digits accuracy. For example, 2.78 would be acceptable. |
| `ratingTooltipContent` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Functionality | Set content inside the tooltip of rating stars |
| `reviewAriaLabel` | PropTypes.string | - | ADA | set aria label on review text |
| `reviewCallback` | PropTypes.func | - | Callbacks | callback function on click of review text. Parameters sent with callback (event) |
| `reviewsText` | PropTypes.string | - | Functionality | Text used after the noOfReviews following the rating stars. |
| `reviewsURL` | PropTypes.string | - | Functionality | Link for reviews |
| `showCaret` | PropTypes.bool | - | Functionality | Shows caret arrow beside the rating stars. |
| `showLabel` | PropTypes.bool | - | Appearance | Pass true label will appear |
| `showPopover` | PropTypes.bool | - | Appearance | Pass true Popover will appear |
| `size` | PropTypes.oneOf(['lg', 'md', 'sm']) | - | Appearance | these are the possible sizes for the Rating component. |
| `starsAriaLabel` | - | - | ADA | set aria label on stars |
| `tabIndex` | PropTypes.number | - | Functionality | Optional control for tabindex |
| `tooltipMinWidth` | PropTypes.number | - | Appearance | Min width of the rating tooltip |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Rating reviewsURL="https://www.staples.com"
  rating={2.5}
  size="md"
  showLabel
  position="top"
  starsAriaLabel=""
  reviewAriaLabel=""
  noOfReviews={5}
  customCSS=""
  id=""
  showPopover
 ratingTooltipContent={<>
        <p>
          4.5
        </p>
      </>} />
```
