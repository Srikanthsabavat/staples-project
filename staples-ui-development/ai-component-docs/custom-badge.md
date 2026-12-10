# CustomBadge

The Badge component is a visual indicator used to highlight status, category, or other short pieces of information. It provides a concise way to display labels and is designed to be flexible and adaptable to various UI contexts.

Badges serve as critical tools for delivering immediate and concise contextual information directly within the user interface. Their function extends beyond mere labeling; they act as visual signifiers that quickly communicate essential details, such as real-time status updates, categorical classifications, notification counts, or even simple, actionable prompts.

By strategically placing badges, we enable users to instantly grasp the significance of specific elements without requiring them to delve into lengthy textual explanations. For example, a badge indicating 'In Stock' on a product listing provides immediate clarity about availability, while a numerical badge on a notification icon instantly conveys the number of pending messages. This quick visual communication significantly enhances the user experience by reducing cognitive load and improving overall efficiency.

Furthermore, By leveraging badges effectively, we can provide users with essential contextual information at a glance, improving their understanding and interaction with the application.


##Size

The size of a badge is essential for its placement and visual impact. We offer two primary sizes to accommodate various UI needs.

**Small:** Designed for compact integration within tight layouts or alongside smaller elements, it maintains visual clarity while minimizing space consumption.

**Large:** Used to highlight more prominent information or when visual emphasis is required, it provides increased visibility and impact.


##Style

The style of a badge influences its visual prominence and aesthetic. We offer two main styles to suit different design requirements.

**Solid:** Uses a filled background color with contrasting text, it provides strong visual emphasis and clear visibility. Recommended to be use for highlighting critical information or active states.

**Outline:** Uses a white background with a colored border and text it offers a more subtle visual cue. Recommended to be use for less critical information or when a cleaner aesthetic is desired.

##Color

Color plays a crucial role in conveying the meaning and urgency of a badge. We offer a range of color options to effectively communicate different states and categories.

This property allows for consistent color coding throughout our products as it is crucial for maintaining a cohesive visual language. Ensure that colors are used in a way that reinforces the information being conveyed. For example, red for errors, green for success.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { CustomBadge } from 'staples-ui/dist/components/CustomBadge/CustomBadge'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `badgeStyle` | PropTypes.oneOf(['solid', 'outline']) | - | Appearance | Determines the background fill style for the component. |
| `children` | PropTypes.string.isRequired | - | Appearance | The text that appears in the component. |
| `color` | PropTypes.string | - | Appearance | Determines the border , background and text - color combination for the component. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `size` | PropTypes.oneOf(['sm', 'lg']) | - | Appearance | Determines the size for the component. |
| `title` | PropTypes.string | - | ADA | Sets the title and aria-label. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<CustomBadge
  color="red"
  size="lg"
  badgeStyle="outline"
>
  {args.children}
</CustomBadge>
```
