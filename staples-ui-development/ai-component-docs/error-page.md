# ErrorPage

The Error Page component is a component comprised of an error status either 404 or 500 and links to refresh or redirect from the page.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { ErrorPage } from 'staples-ui/dist/components/ErrorPage/ErrorPage'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.node, PropTypes.arrayOf(PropTypes.node), ]) | - | Markup | Allows consumers to replace the default error content. |
| `errorMessages` | - | - | Behaviour | Allows consumers to customize the main and sub error text. |
| `errorPageMessages` | PropTypes.object | - | DEPRECATED | Deprecated. Use errorMessages and links instead. mainText, subMainText, errorMessage, buttonAndLinkText, exploringText, and continueText are grouped together in this prop object. |
| `exploringUrl` | PropTypes.string | - | DEPRECATED | Deprecated. Use links instead. |
| `id` | PropTypes.string | - | Markup | Custom id applied to the root container. |
| `links` | - | - | Behaviour | Allows consumers to customize the displayed action links. |
| `redirectionUrl` | PropTypes.string | - | DEPRECATED | Deprecated. Use links instead. |
| `refreshingPage` | PropTypes.bool | - | DEPRECATED | Deprecated. Use links instead. |
| `statusCode` | PropTypes.oneOf([404, 500, 'none']) | - | Appearance | Defines the type of error code. One of 404, 500, or none. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<ErrorPage
  statusCode={404}
> />
```
