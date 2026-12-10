# ImageCarousel

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ImageCarousel } from 'staples-ui/dist/components/Carousel/ImageCarousel/ImageCarousel'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.node | - | Props | Images |
| `initialPosition` | PropTypes.number | - | Props | Sets initial index for internal state value. |
| `onPlay` | PropTypes.func | - | Callbacks | If child mediaType is video, this callback can be triggered from click. |
| `onPositionChange` | PropTypes.func | - | Callbacks | Called whenever the current position changes |
| `preRenderRange` | PropTypes.number | - | Props | A blank div is rendered by default for each child. Use this to control rendering around the currently selected index. During animation, all items between the starting index (0) and the target index will be rendered and remain so until unmounted. |
| `ref` | - | - | Callbacks | Pass a ref for Imperative functions to manipulate carousel from external source. |
| `showArrows` | PropTypes.bool | - | Props | Toggle arrow controls |
| `showDots` | PropTypes.bool | - | Props | Toggle dot controls |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<ImageCarousel
  onPositionChange={fn()}
  onPlay={fn()}
>
    {imgItems.map((img, index) => <img key={index} src={img.url} alt={img.alt} mediaType={img.mediaType} style={{
    width: '100%'
  }} />)}
  </ImageCarousel>
```
