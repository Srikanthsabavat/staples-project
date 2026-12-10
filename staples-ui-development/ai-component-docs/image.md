# Image

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Image } from 'staples-ui/dist/components/Image/Image'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `altText` | PropTypes.string | - | ADA | ALT text for the image. |
| `ariaLabel` | PropTypes.string | - | Attributes | It represent ariaLabel of Image. |
| `ariaLabelledby` | PropTypes.string | - | Attributes | It represent ariaLabelledby of Image. |
| `className` | PropTypes.string | - | - | - |
| `customCSS` | PropTypes.oneOfType([ PropTypes.string, PropTypes.object, PropTypes.array, ]) | - | Markup | To customize the css properties. |
| `height` | PropTypes.string | - | Appearance | Set the height of the component. |
| `id` | PropTypes.string | - | Markup | optional id |
| `images` | PropTypes.arrayOf(PropTypes.string) | - | Appearance | Where you specify the actual image assets for use on site. The Picture tag assumes art direction. If you just need to scale down a single image, use the ResImg component instead. |
| `isInPictureTag` | PropTypes.bool | - | Appearance | Boolean. Default isInPictureTag is false. |
| `lazyload` | PropTypes.bool | - | Appearance | determines whether or not to use lazysizes API or simply embed the image. |
| `onImgLoad` | PropTypes.func | - | Callback | Callback fires onLoad of image. It will return true or false when image get uploads. Parameters sent with callback (event, value) |
| `src` | PropTypes.string | - | Appearance | It represent the src of the Image component. |
| `srcMedia` | PropTypes.array | - | Appearance | Where the associated media queries are specified. |
| `tabIndex` | PropTypes.string | - | Attributes | tabIndex of Image. |
| `width` | PropTypes.string | - | Appearance | Set the width of the component. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Image
  images={[]}
  altText=""
  id=""
 images={images} />
```
