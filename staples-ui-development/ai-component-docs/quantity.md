# Quantity

The Quantity component accepts ref which is forwarded.

  ## Refs
  You may attach a ref to the Quantity and it will be forwarded.
  There is a updateValue function to call with your custom ref:

  - updateValue: call with `MyRef.current.updateValue(4)`

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Quantity } from 'staples-ui/dist/components/Quantity/Quantity'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabels` | PropTypes.object | - | ADA | - dropdownBtn:(string) defaults to 'Dropdown menu button'    - moreBtn:(string) defaults to 'Select quantity over '    - selectedOption:(string) defaults to 'Checked'    - input:(string) defaults to 'Enter quantity'    - component:(string) defaults to 'quantity selector' |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `defaultValue` | PropTypes.number | - | Input Values | The value the Quantity will display when loaded. |
| `disabled` | PropTypes.bool | - | Appearance | Sets the quantity input/dropdown to disabled. |
| `dropdownAlignment` | PropTypes.oneOf(['left', 'right']) | - | Appearance | Determines the alignment of the dropdown menu, either aligning the edge to the left of the of the button or the right. The default is left. |
| `dropdownDirection` | PropTypes.oneOf(['up', 'down', 'auto']) | - | Appearance | Determines the direction the dropdown menu will appear when opened, either "up" or "down" or the default ("auto"). If "auto", the dropdown will calculate whether to go up or down based on the page height. |
| `dropdownHeight` | PropTypes.string | - | Appearance | CSS value that will determine the height of the dropdown menu. |
| `errorMessages` | PropTypes.object | - | Appearance | - increment:(string) Defaults to 'Quantity must be in increments of '    - max:(string) Defaults to 'Max qty = '    - min:(string) Defaults to 'Min qty = ' |
| `errorPosition` | PropTypes.oneOf(['top', 'bottom', 'left', 'right']) | - | Appearance | Determines the position of the error message around the input/dropdown button. One of "top", "bottom", "left", or "right" |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `increment` | PropTypes.number | - | Input Values | Quantities will be restricted to an increment, starting with minValue. For example, increment = 3 and minValue = 3. Then the quantity amounts will be: 3, 6, 9... NOTE: if you do not set a min value, the count will start at 1 (i.e., defulat min value, increment = 3: amounts will be: 1, 4, 7...) |
| `inputOnly` | PropTypes.bool | - | Appearance | If true component renders as input. |
| `label` | PropTypes.string | - | Appearance | Text that will appear above the quantity button |
| `maxValue` | PropTypes.number | - | Input Values | The largest possible quantity |
| `minValue` | PropTypes.number | - | Input Values | The smallest possible quantity. |
| `name` | PropTypes.string | - | Markup | If more than one quantity component is on the page, this name will be used to differentiate them in the form data. |
| `onQuantitySelect` | PropTypes.func | - | Callbacks | Callback when user selects a quantity. Parameters sent with callback (quantity). |
| `onQuantityUpdater` | PropTypes.func | - | Callbacks | Callback when user updates the quantity using the check icon from button. Parameters sent with callback (quantity). |
| `pricingGroup` | PropTypes.arrayOf(PropTypes.shape({ from: PropTypes.number.isRequired, price: PropTypes.number, priceLabel: PropTypes.string, icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]), message: PropTypes.string, iconSize: PropTypes.number, iconColor: PropTypes.string, })) | - | Data | ## Pricing Group Configuration      The pricingGroup prop accepts an array of objects with the following properties:      - **from** (number, required): The minimum quantity for this pricing tier   - **price** (number, optional): The price per unit   - **priceLabel** (string, optional): Custom label for price (defaults to "per unit")   - **icon** (ReactNode, optional): Rendered direct icon element (preferred)   - **icon** (string, optional): Deprecated legacy icon name; retained for backwards compatibility   - **message** (string, optional): Additional message text (e.g., "Delivery only")   - **iconSize** (number, optional): Deprecated. Set size on the rendered icon instead (legacy default: 14)   - **iconColor** (string, optional): Deprecated. Set color on the rendered icon instead      ### Examples:      ### Migrate string pricing icons    **Before (deprecated string icon):**   ```jsx   { from: 1, icon: 'delivery-truck', message: 'Delivery only', iconSize: 14, iconColor: 'brand' }   ```    **After (rendered direct icon):**   ```jsx   import DeliveryTruckIcon from 'staples-ui/dist/icons/delivery-truck'    {      from: 1,      price: 9999.99,     priceLabel: 'per unit',     icon: <DeliveryTruckIcon size={14} color="brand" />,     message: 'Delivery only',   }   ```       **Price only (Backward Compatible):**   ```jsx   { from: 1, price: 23.99 }   ```      **Icon and message without price:**   ```jsx   { from: 1, icon: <DeliveryTruckIcon color="color_green_600" size={14} />, message: 'Free shipping' }   ```      ### Rendering:   - Price and priceLabel appear on the same line   - Icon and message appear on a second line below (if provided)      ### Note:   - Configure size, color, animation, and accessibility props on the rendered direct icon.   - iconSize and iconColor apply only to deprecated string icon names. iconColor must be a valid token name from the design system (e.g., 'brand', 'color_red_600', 'ink_blue'), not a CSS color value. |
| `showPricing` | PropTypes.bool | - | Markup | To show pricing and a label (per unit qty). |
| `showQtyButton` | PropTypes.bool | - | Markup | If true, a button will be shown to allow users to update the quantity. |
| `size` | PropTypes.oneOf(['xs', 'sm', 'md']) | - | Appearance | Determines size of quantity input/dropdown, either "xs", "sm" or "md". |
| `width` | PropTypes.string | - | Markup | Default width of button is 129px. If set to "100%", the button will take the full width of its parent container. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Container>
    <Quantity
  id="quantity-base"
 />
  </Container>
```
