# ResponsiveImage

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ResponsiveImage } from 'staples-ui/dist/components/ResponsiveImage/ResponsiveImage'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `altText` | PropTypes.string | - | ADA | ALT text for the image. |
| `className` | PropTypes.string | - | - | - |
| `customCSS` | PropTypes.oneOfType([ PropTypes.string, PropTypes.object, PropTypes.array, ]) | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | optional id |
| `imagePath` | - | - | Appearance | The `<Picture>` component assumes that all images in the srcset come from the same domain. Here is where you specify JUST the domain the assets come from. |
| `images` | PropTypes.array | - | Appearance | Where you specify the actual image assets for use on site. The Picture tag assumes art direction. If you just need to scale down a single image, use the ResImg component instead. |
| `lazyload` | PropTypes.bool | - | Appearance | determines whether or not to use lazysizes API or simply embed the image. |
| `onImgLoad` | PropTypes.func | - | Callback | Callback fires onLoad of image. It will return true or false when image get uploads. Parameters sent with callback (event, value) |
| `srcMedia` | - | - | Appearance | Where the associated media queries are specified |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<ResponsiveImage
  images={[]}
  altText=""
  id=""
 images={images} />
```
