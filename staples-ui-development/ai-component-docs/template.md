# Template

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Template } from 'staples-ui/dist/components/Template/Template'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Functionality | The content of the component |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<TemplateStoryContainer>
    Click to change color
    <Template
  id="template-story"
>
      Template content
    </Template>
  </TemplateStoryContainer>
```
