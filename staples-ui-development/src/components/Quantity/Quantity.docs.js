export const quantityDocs = `
  The Quantity component accepts ref which is forwarded.

  ## Refs
  You may attach a ref to the Quantity and it will be forwarded.
  There is a updateValue function to call with your custom ref:

  - updateValue: call with \`MyRef.current.updateValue(4)\`
`

export const ariaLabels = `
   - dropdownBtn:(string) defaults to 'Dropdown menu button'
   - moreBtn:(string) defaults to 'Select quantity over '
   - selectedOption:(string) defaults to 'Checked'
   - input:(string) defaults to 'Enter quantity'
   - component:(string) defaults to 'quantity selector'
`

export const errorMessages = `
   - increment:(string) Defaults to 'Quantity must be in increments of '
   - max:(string) Defaults to 'Max qty = '
   - min:(string) Defaults to 'Min qty = '
`

export const pricingGroupInfo = `
  ## Pricing Group Configuration
  
  The pricingGroup prop accepts an array of objects with the following properties:
  
  - **from** (number, required): The minimum quantity for this pricing tier
  - **price** (number, optional): The price per unit
  - **priceLabel** (string, optional): Custom label for price (defaults to "per unit")
  - **icon** (ReactNode, optional): Rendered direct icon element (preferred)
  - **icon** (string, optional): Deprecated legacy icon name; retained for backwards compatibility
  - **message** (string, optional): Additional message text (e.g., "Delivery only")
  - **iconSize** (number, optional): Deprecated. Set size on the rendered icon instead (legacy default: 14)
  - **iconColor** (string, optional): Deprecated. Set color on the rendered icon instead
  
  ### Examples:
  
  ### Migrate string pricing icons

  **Before (deprecated string icon):**
  \`\`\`jsx
  { from: 1, icon: 'delivery-truck', message: 'Delivery only', iconSize: 14, iconColor: 'brand' }
  \`\`\`

  **After (rendered direct icon):**
  \`\`\`jsx
  import DeliveryTruckIcon from 'staples-ui/dist/icons/delivery-truck'

  { 
    from: 1, 
    price: 9999.99,
    priceLabel: 'per unit',
    icon: <DeliveryTruckIcon size={14} color="brand" />,
    message: 'Delivery only',
  }
  \`\`\`

  
  **Price only (Backward Compatible):**
  \`\`\`jsx
  { from: 1, price: 23.99 }
  \`\`\`
  
  **Icon and message without price:**
  \`\`\`jsx
  { from: 1, icon: <DeliveryTruckIcon color="color_green_600" size={14} />, message: 'Free shipping' }
  \`\`\`
  
  ### Rendering:
  - Price and priceLabel appear on the same line
  - Icon and message appear on a second line below (if provided)
  
  ### Note:
  - Configure size, color, animation, and accessibility props on the rendered direct icon.
  - iconSize and iconColor apply only to deprecated string icon names. iconColor must be a valid token name from the design system (e.g., 'brand', 'color_red_600', 'ink_blue'), not a CSS color value.
`

export const code = `
  
`
