# Tooltip

Tooltip opens on hover and focus; Popover opens on click by default. Both choose the popup role automatically.

### Popup roles

| Content | Role | Trigger relationship |
| --- | --- | --- |
| Text or images without focusable elements | `tooltip` | `aria-describedby` |
| Enabled links, buttons, fields, or `hasCloseButton` | Non-modal `dialog` | `aria-controls` and `aria-haspopup="dialog"` |

Changing the content can change the role. Hidden or disabled controls do not count.

**`ariaRole` affects the trigger wrapper, not the popup.** It also supplies a role for non-native triggers without an explicit role. Usually leave it unset.

Give the trigger a clear name. Buttons announce as buttons; inputs and links keep their native roles. Tab enters popup controls; Escape closes the popup and returns focus to the trigger. Inside a Drawer, Tab stays within its focus boundary.

No new props are required. Tests should query `tooltip` for plain help and `dialog` for interactive content.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Tooltip } from 'staples-ui/dist/components/Tooltip/Tooltip'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `_isRunFromSnapshotTest` | PropTypes.bool | - | - | - |
| `ariaLabel` | PropTypes.string | - | Tooltip ADA | Fallback name for unnamed triggers or dialogs without a referenced trigger. |
| `ariaRole` | PropTypes.string | - | Tooltip ADA | Role for the trigger wrapper and non-native triggers without an explicit role. Does not set the popup role. Usually leave unset. |
| `backgroundColor` | PropTypes.string | - | Tooltip Appearance | background color of tooltip |
| `behavior` | PropTypes.oneOf(['float', 'solid']) | - | Tooltip Behavior | float: simple tooltip follows mouse<br/>       solid: sets tooltip according to position prop |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]).isRequired | - | Required | Popup content. Plain help uses tooltip; enabled links or controls use dialog. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `delayHide` | PropTypes.number | - | Tooltip Behavior | User can set delayHide in microseconds to delay in Hide of Tooltip |
| `id` | PropTypes.string.isRequired | - | Required | Unique id that binds trigger element to Tooltip component. |
| `isDisabledTriggerElement` | PropTypes.bool | - | Tooltip ADA | To support disabled trigger element for ADA |
| `maxWidth` | PropTypes.number | - | Tooltip Appearance | Sets max width of Tooltip |
| `onHoverPopover` | PropTypes.bool | - | Tooltip Behavior | Opens on hover. This is a boolean setting, not an event callback. |
| `openModal` | PropTypes.bool | - | Tooltip Behavior | Opens the popup. Does not make it modal. |
| `position` | PropTypes.oneOf(['top', 'bottom', 'left', 'right']) | - | Tooltip Behavior | Tooltip placement around element |
| `showOnFocus` | PropTypes.bool | true | Tooltip ADA | Opens on keyboard focus. Does not change the popup role. |
| `triggerElement` | PropTypes.node.isRequired | - | Required | Element that triggers tooltip |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Card } from 'staples-ui/dist/components/Card/Card'

<TooltipDemo
  onHoverPopover
  backgroundColor="color_white"
  behavior="solid"
  id="cardTooltip"
  position="top"
  ariaLabel="Card tooltip details"
  triggerElement={<Card>
    Card Example for tooltip
  </Card>}
 />
```
