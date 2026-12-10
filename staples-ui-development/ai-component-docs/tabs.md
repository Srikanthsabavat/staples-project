# Tabs

Tabs is a compound component that is composed of a title and associated content. The content changes based on which title button is clicked. Use Tabs as the parent container to all of the Tabs subcomponents.

  ## Required Subcomponents
   - Tabs.TabContainer (wrapper that contains all of the indivial tab title elements)
   - Tabs.Tab (tab title element)
   - Tabs.TabContentContainer (wrapper that creates the body for the tab content)
   - Tabs.TabContent (main content area for the tab content that changes based on which tab is currently active)

  ## Ref
   - Method changeTab  passed from ref (change the active tab position with calling the onClick.)
   - Method setActiveTab  passed from ref (only wanted to change the active tab position without calling the onClick.)

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Tabs } from 'staples-ui/dist/components/Tabs/Tabs'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | - | - |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `defaultTab` | PropTypes.number.isRequired | - | Appearance | The default tab that will appear active on load. The value is the index of the tab to appear on load. |
| `disabled` | PropTypes.bool | - | Appearance | Determines whether a tab is disabled |
| `forceTabCarousel` | PropTypes.bool | - | Appearance | Forces use of just the tab carousel and not the offset carousel/tab carousel combination solution. This is a temporrary prop -- it will be removed once TabCarousel has been rewritten. |
| `id` | PropTypes.string | - | Markup | The unique id for the Tabs parent component. |
| `index` | - | - | Markup | Required prop for Tab and TabContent. This is what links Tab to TabContent. The value is a number. |
| `isXSTabReset` | PropTypes.bool | - | Appearance | To show the selected tab viewport for XS |
| `leftAlign` | PropTypes.bool | - | Appearance | Determines whether tabs are left align, should be add in TabContainer |
| `onClick` | PropTypes.func | - | Callbacks | Applies an onClick callback to the tabs and provides the current tab. Add to the Tabs parent component. |
| `rendersAllTabsInfo` | PropTypes.bool | - | Appearance | To render all the tabs content. |
| `size` | PropTypes.PropTypes.oneOf(['lg', 'sm']) | - | Appearance | Determines the size for the component. |
| `tabHeight` | PropTypes.number | - | Appearance | The height (px) of each individual tab. The default is 48 for large variant and 32 for small variant. |
| `tabsContainerHeight` | PropTypes.number | - | Appearance | This sets the height (px) of the vertical carousel for the Tabs component. |
| `tabWidth` | PropTypes.number | - | Appearance | The width (px) of each individual tab. The default is 220 for large variant and width is 100% for small variant. |
| `variant` | PropTypes.oneOf(['vertical', 'horizontal']) | - | Appearance | This changes the orientation of the tabs component, be sure to check the code example and configure your code appropriately. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<TabsStoryDemo
  defaultTab={0}
  id="Tabs-1"
  onClick={()=>{}}
  variant="horizontal"
  disabled
 />
```
