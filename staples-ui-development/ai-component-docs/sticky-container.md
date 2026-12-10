# StickyContainer

The Sticky Container is a full width, short content area that will sit statically on the page until the user scrolls past it. At that
point the container will stick to the top and/or bottom of the page. This container should have full width content, and should have a small vertical size.
It should begin as static content within page content, the position of the static content will determine the scroll point of the component.

NOTE: In Storybook docs mode the simulation may not be pixel perfect. The sticky container should hide its static content area when in the flow of the page. Please see the canvas view of the example.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { StickyContainer } from 'staples-ui/dist/components/StickyContainer/StickyContainer'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `backgroundColor` | PropTypes.string | - | Appearance | Background color of the container. |
| `bottomMargin` | PropTypes.number | - | Appearance | The margin between the bottom edge of the page and the , when fixed to bottom. |
| `boxShadow` | PropTypes.bool | - | Appearance | Show box-shadow when header is sticky. default value is false. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Markup | The content of the sticky container. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `height` | PropTypes.oneOfType([ PropTypes.number, PropTypes.string, ]) | - | Functionality | Send height to prevent the layout shifting. Height prop pass as a number |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `spacer` | - | - | Appearance | The spacer should maintain a space in the page flow which is the height of the Sticky Container when it is fixed to the top or bottom of the page. |
| `stickToAbove` | PropTypes.bool | - | Behavoir | The Sticky Container should stick to the top when scrolled past, scrolling down. |
| `stickToBelow` | PropTypes.bool | - | Behavoir | The Sticky Container should stick to the bottom when scrolled past, scrolling back up the page. |
| `topMargin` | PropTypes.number | - | Appearance | The margin between the top edge of the page and the Sticky Container, when fixed to top. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<StickyContainer
  backgroundColor="color_gray_200"
  stickToAbove
  topMargin={0}
  bottomMargin={0}
>
    <p>
      Add your content to the Sticky Container's children prop.
    </p>
    <p>
      In order to have the content match page content spacing, and have a 1440px max width, put your sticky content inside a Container component.
    </p>
    <p>
      The topMargin prop will also trigger when the top position of the content less the topMargin amount. This is done to avoid colliding with other top aligned sticky content.
    </p>
  </StickyContainer>
```
