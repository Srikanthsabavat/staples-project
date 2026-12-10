# BottomSheet

A BottomSheet that opens to a specified **peekHeight**, can expand to full height, and supports drag/swipe gestures to collapse or close.
- **ARIA**: role="dialog", aria-modal="true", and focus trap.
- **Gestures**: drag up to expand, drag down ≥½ peekHeight to close.
- **Imperative API**: `ref.current.open()` / `ref.current.close()`.
See Material M3 guidelines for Bottom Sheets.

## Import

Import directly from the component module to preserve tree shaking.

```js
import BottomSheet from 'staples-ui/dist/components/BottomSheet/BottomSheet'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string.isRequired | - | Accessibility | ARIA label for the dialog (announced to screen readers). |
| `bodyCustomCSS` | - | - | Appearance | Custom CSS injected into the Body section. |
| `children` | PropTypes.node.isRequired | - | - | - |
| `footerCustomCSS` | - | - | Appearance | Custom CSS injected into the Footer section. |
| `headerCustomCSS` | - | - | Appearance | Custom CSS injected into the Header section. |
| `maxHeight` | PropTypes.number | - | - | - |
| `onClose` | PropTypes.func | - | Events | Fired when the sheet fully closes (off screen). |
| `onOpen` | PropTypes.func | - | Events | Fired when the sheet reaches peek height. |
| `peekHeight` | PropTypes.number.isRequired | - | Appearance | Initial height (in px) of the bottom sheet when first opened ("peek"). |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<BottomSheet> />
```
