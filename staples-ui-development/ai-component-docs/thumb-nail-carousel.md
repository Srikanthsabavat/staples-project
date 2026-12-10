# ThumbNailCarousel

Thumbnails are small images, showing the content of each slide.

## ThumbNailCarousel Example -

```

  <ThumbNailCarousel {...args}>
   {children}
    </ThumbNailCarousel>

    args = {
        thumbnails: imgItems,
        title: 'Customer Photos',
        children: null,
        dots: true,
      }

```

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ThumbNailCarousel } from 'staples-ui/dist/components/Carousel/ThumbNailCarousel'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]) | - | Appearance | The items in the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `dots` | PropTypes.bool | - | Appearance | Shows pagination dots for component. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `onArrowClick` | PropTypes.func | - | Callback | Callback function called whenever user navigates via the arrows or swipe. |
| `showControls` | PropTypes.bool | - | Appearance | Shows the arrow controls for the component. |
| `size` | PropTypes.oneOf(['sm', 'md', 'lg']) | - | Appearance | Sets the arrow size for the component. |
| `thumbnails` | PropTypes.array | - | Appearance | (array of objects) an array of all thumbnails including the following key/values, src, alt and title. |
| `title` | PropTypes.string | - | Appearance | The title for the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Rating } from 'staples-ui/dist/components/Rating/Rating'

<ThumbNailCarousel
  thumbnails={imgItems}
  title="Customer Photos"
  dots
 onArrowClick={arrowCallbackFn}>
    <div>
      <RatingContent>
        <div>
          <Rating noOfReviews={5} rating={2.5} ratingTooltipContent={<>
                <p>
                  <a href="https://www.google.com">
                    4.5
                  </a>
                </p>
              </>} reviewCallback={() => {}} showLabel />
        </div>
        <div>
          Posted Aug 27, 2020
        </div>
      </RatingContent>
      <HeadingContent>
        Excellent
      </HeadingContent>
      <TextContent>
        {`They sound good, the ANC is very good. Comfortable, but not a secure
        enough fit to use them while exercising. Connected to my cell phone
        they're very good. If they are also connected to my MacBook then the
        sound will twitch on occasion. If they're connected to my PC (alone or
        w/ phone as well, they will outright CRASH after a few minutes and the
        headset reboots itself.`}
      </TextContent>
    </div>
  </ThumbNailCarousel>
```
