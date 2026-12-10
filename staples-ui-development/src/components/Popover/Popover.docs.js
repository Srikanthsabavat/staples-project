export const popupAccessibilityDescription = `Tooltip opens on hover and focus; Popover opens on click by default. Both choose the popup role automatically.

### Popup roles

| Content | Role | Trigger relationship |
| --- | --- | --- |
| Text or images without focusable elements | \`tooltip\` | \`aria-describedby\` |
| Enabled links, buttons, fields, or \`hasCloseButton\` | Non-modal \`dialog\` | \`aria-controls\` and \`aria-haspopup="dialog"\` |

Changing the content can change the role. Hidden or disabled controls do not count.

**\`ariaRole\` affects the trigger wrapper, not the popup.** It also supplies a role for non-native triggers without an explicit role. Usually leave it unset.

Give the trigger a clear name. Buttons announce as buttons; inputs and links keep their native roles. Tab enters popup controls; Escape closes the popup and returns focus to the trigger. Inside a Drawer, Tab stays within its focus boundary.

No new props are required. Tests should query \`tooltip\` for plain help and \`dialog\` for interactive content.
`
