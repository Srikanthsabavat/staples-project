# Popover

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
import { Popover } from 'staples-ui/dist/components/Popover/Popover'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `_isRunFromSnapshotTest` | PropTypes.bool | - | - | - |
| `analyticsCallBack` | PropTypes.func | - | Callbacks | Function, if you pass the prop, the call back will trigger on the children. |
| `ariaLabel` | PropTypes.string | - | Popover ADA | Fallback name for unnamed triggers or dialogs without a referenced trigger. |
| `ariaRole` | PropTypes.string | - | Popover ADA | Role for the trigger wrapper and non-native triggers without an explicit role. Does not set the popup role. Usually leave unset. |
| `backgroundColor` | PropTypes.string | - | Popover Appearance | background color of popover |
| `behavior` | PropTypes.oneOf(['float', 'solid']) | - | - | - |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]).isRequired | - | - | Popup content. Plain help uses tooltip; enabled links or controls use dialog. |
| `customCSS` | PropTypes.string | - | - | - |
| `globalEventOff` | - | - | Popover Behavior | Popover global event close |
| `hasCloseButton` | PropTypes.bool | - | Popover Behavior | Adds a close button and selects the dialog role. Closing returns focus to the trigger. |
| `isDisabledTriggerElement` | PropTypes.bool | - | - | - |
| `isShallowRender` | PropTypes.bool | - | Popover Behavior | Popover rendering handled in case of shallow render |
| `maxWidth` | PropTypes.number | - | Popover Appearance | Sets max width of Popover |
| `minWidth` | PropTypes.number | - | - | - |
| `onClose` | PropTypes.func | - | Callbacks | Callback for when Popover closes |
| `onHoverPopover` | PropTypes.bool | - | Popover Appearance | Popover will show on hover. onHoverPopover props pass as true |
| `openModal` | PropTypes.bool | - | Popover Behavior | Opens the popup. Does not make it modal. |
| `position` | PropTypes.oneOf(['top', 'bottom', 'left', 'right']) | - | Popover Behavior | Popover placement around element |
| `scrollHide` | PropTypes.bool | - | Popover Appearance | Hide Popover on Scroll |
| `shouldStopPropagation` | PropTypes.bool | - | Popover Behavior | Popover event propagation handling |
| `showCaret` | PropTypes.bool | - | Popover Appearance | Toggles visibility of Popover caret (arrow) |
| `showOnFocus` | PropTypes.bool | false | Popover ADA | Opens on keyboard focus. Does not change the popup role. |
| `triggerElement` | PropTypes.node.isRequired | - | - | Element that triggers popover |
| `useButton` | PropTypes.bool | - | - | - |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Card } from 'staples-ui/dist/components/Card/Card'

<StoryContainer>
      <Popover
  backgroundColor="color_white"
  id="cardPopover"
  position="top"
  showCaret
  triggerElement={<Card isClickable>
    Card Example
  </Card>}
  behavior="solid"
  scrollHide
>
        {children}
      </Popover>
    </StoryContainer>
```
