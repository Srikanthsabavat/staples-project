# VerticalCarousel

The vertical carousel can be used to show a vertical column of thumbnails that are used to select an image. The consumer controls the large image and must send the data for thumbnail images and the callbacks for thumbnail selection.

## VerticalCarousel Example -

```
thumbnails= [
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196473_sc7?wid=70&hei=70',
    title: 'title 4',
    alt: 'alt 4',
    ariaLabel: 'View product image',
  },
]

args = {
    selectThumbCallback: null,
    isSupress: false,
  }

<VerticalCarousel
selectedThumb={7}
thumbnails={thumbnails}
thumb3d
videoThumbCount={3}
{...args}
/>

```

## Import

Import directly from the component module to preserve tree shaking.

```js
import { VerticalCarousel } from 'staples-ui/dist/components/Carousel/VerticalCarousel'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaHidden` | PropTypes.bool | - | ADA | Defaults to true, in order to skip the ADA compliance, send false in order to get the tabIndex / ADA working. Default is true. |
| `customCSS` | PropTypes.string | - | Markup | We can add custom css |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `initialPosition` | PropTypes.number | - | Props | Sets initial index for internal state value. |
| `onArrowClick` | PropTypes.func | - | Callbacks | Call back function for arrow. When click on the arrow then call |
| `onFocusChange` | PropTypes.func | - | Callbacks | Callback function on select thumb. Parameters sent with callback (id, imageThumbnails[id]). |
| `onPlay` | PropTypes.func | - | Callbacks | Callback function on select 3d/video thumb, Parameters send with callback (thumb). |
| `selectedThumb` | - | - | Appearance | It will show selected thumb |
| `showControls` | PropTypes.bool | - | State Control | Shows the arrow controls for the component. |
| `thumbnails` | PropTypes.arrayOf( PropTypes.shape({ src: PropTypes.string, alt: PropTypes.string, title: PropTypes.string, ariaLabel: PropTypes.string, mediaType: PropTypes.string, thumbnailNode: PropTypes.node, }) ).isRequired | - | Appearance | (Array of objects) an array of all thumbnails including the following key/values: src: img file path, alt: alt tag for product, title: title of product, ariaLabel: aria-label of product, thumbnailNode: optional custom thumbnail content rendered inside the thumbnail slot |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<div style={{
  display: 'flex'
}}>
    <VerticalCarousel selectedThumb={0} thumbnails={thumbnails} onArrowClick={arrowCallbackFn} onFocusChange={(a, b, c) => {
    console.log('change', a, b, c);
  }} onPlay={(a, b, c) => {
    console.log('play', a, b, c);
  }} />
  </div>
```
