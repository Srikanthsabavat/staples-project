# VisualFilter

<p style="margin-bottom: 12px;">
  <a
    href="https://www.figma.com/design/LK61JG5owoBkMZIKIWlOEz/StaplesUI-Components-Library?node-id=19-3811&m=dev"
    target="_blank"
    rel="noopener noreferrer"
  >
    🔗 Figma
  </a>
  &nbsp;|&nbsp;
  <a
    href="https://bitbucket.staples.com/projects/EUF/repos/staples-ui/browse/src/components/VisualFilter"
    target="_blank"
    rel="noopener noreferrer"
  >
    📁 Bitbucket
  </a>
</p>

## Example JSON Data Structure
Please refer to the `.stories.js` file for integration examples.

---

### ADA Notes:
- If no `url` is given, the component behaves as a **button**.
- If a `url` is present, it behaves as a **link**.

---

### UX Notes:
- **Bleed Images:** Use a **1:1 ratio** for best fit without cropping.
- **Background Images:** Use a **1:1.75 ratio** for optimal alignment and content preservation.
- If `retainAspectRatio` is **enabled**, images may crop to fit the area.
- If `retainAspectRatio` is **disabled**, images stretch to fill the space.

---

### Recent Breaking Changes:
- Icons are now **generated internally** rather than passed as children.
- **iconColor** controls the item color scheme. Prefer **icon={AccountIcon}** with a direct icon component; **iconName** remains a deprecated fallback on VisualFilter.Item.
- The `iconColor` prop maps to **Staples UI controlled color schemes**.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { VisualFilter } from 'staples-ui/dist/components/VisualFilter/VisualFilter'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | - | - | Sub-Component | If not set we will default to label. |
| `background` | PropTypes.bool | - | Sub-Component | If true, the image is rendered as a background for the label, with bleed automatically enabled. |
| `bleed` | PropTypes.bool | - | Sub-Component | When enabled, the image section bleeds to the edge by removing default padding. |
| `border` | PropTypes.bool | - | Sub-Component | Controls whether a border is displayed around the tile. |
| `carouselProps` | PropTypes.object | - | Main Component | Props passed to the Carousel subcomponent for advanced customization. |
| `children` | PropTypes.node | - | Sub-Component | Contains the media for each child item. Typically supports image and icon types. |
| `customCSS` | - | - | Main Component | Custom CSS for styling the main component container. |
| `icon` | - | - | Sub-Component | Direct icon component. Takes precedence over iconName and receives VisualFilter color and size. |
| `iconColor` | PropTypes.oneOf(['red', 'blue', 'green', 'orange', 'black', 'pink']) | - | Sub-Component | These will map to a staples-ui defined color and dual tone backdrop. |
| `iconDualTone` | PropTypes.bool | - | Sub-Component | Displays a backdrop behind an icon.  color is mapped by stpales-ui dependant on iconColor. |
| `iconName` | PropTypes.string | - | Sub-Component | Deprecated legacy icon name. Use icon instead. |
| `id` | - | - | Sub-Component | A unique identifier for each child item. |
| `isSelected` | - | - | Deprecated | Deprecated: Previously used to indicate the selected state by underlining the filter. |
| `label` | - | - | Sub-Component | The text label displayed on each child item. |
| `labelCSS` | - | - | Sub-Component | Custom CSS for styling the label on child items. |
| `mediaType` | - | - | Sub-Component | Specifies the media type (e.g., "image" or "icon") for child items. |
| `onClickHandler` | - | - | Sub-Component | Arguments(selected, id, event).  Selected is now always true as filter is not toggled. |
| `orientation` | PropTypes.oneOf(['horizontal', 'vertical']) | - | Sub-Component | Determines the orientation of the tile (vertical or horizontal). |
| `retainAspectRatio` | PropTypes.bool | - | Sub-Component | Preserving aspect ratio will change the html, the imag will be removed and values like srcc and alt text stripped out and added to css and aria label. |
| `touch` | PropTypes.bool | - | Deprecated | Deprecated: Functionality now managed via `carouselProps`. |
| `variant` | - | - | Deprecated | Deprecated: Previously used to control hover effects. Only one hover effect is now supported. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<VisualFilterStoryDemo
  border
  orientation="vertical"
  carouselProps={{customCSS:'background: white;'}}
 />
```
