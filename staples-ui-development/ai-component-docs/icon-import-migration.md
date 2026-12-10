# Individual icon import migration

Use this procedure when converting existing Staples UI `Icon`, `DoubleIcon`, or
`Logo` usages to direct modules. Direct modules include only the requested SVG
definition. The registry-backed name-based components are deprecated because they
load complete registries.

## Decide whether to migrate

Migrate every call site. When an icon changes with UI state, import each direct icon
and render it in the existing condition.

```jsx
// Before: replace this legacy usage with a direct module.
<Icon name="account" size={24} title="Account" />

// Keep the existing UI-state condition and render direct icon components.
import CaretDownIcon from 'staples-ui/dist/icons/caret-down'
import CaretUpIcon from 'staples-ui/dist/icons/caret-up'

return isOpen ? <CaretUpIcon size={14} /> : <CaretDownIcon size={14} />
```

## Find the exact module

Copy this file into the AI prompt before generating imports. It provides the migration
procedure, guardrails, and examples needed to convert call sites safely.

For ordinary names, the final path segment is the legacy name unchanged:

- Icons: `staples-ui/dist/icons/<legacy-name>`
- Logos: `staples-ui/dist/icons/logos/<legacy-name>`

Use the map for these naming exceptions:

| Legacy name | Direct module | Generated component |
| --- | --- | --- |
| `1099` | `staples-ui/dist/icons/1099` | `Price1099Icon` |
| `sign-in or register` | `staples-ui/dist/icons/sign-in-or-register` | `SignInOrRegisterIcon` |
| `Staples Protection & Support` | `staples-ui/dist/icons/staples-protection-and-support` | `StaplesProtectionSupportIcon` |

## Transform call sites

Prefer a default import. It makes the migration independent of generated component
capitalization while retaining all existing props except `name`.

### Static icon

```jsx
// Before
import { Icon } from 'staples-ui/dist/components/Icon/Icon'

<Icon name="account" size={24} color="brand" title="Account" />

// After
import AccountIcon from 'staples-ui/dist/icons/account'

<AccountIcon size={24} color="brand" title="Account" />
```

### Logo

```jsx
// Before
import { Logo } from 'staples-ui/dist/components/Icon/Logo'

<Logo name="apple-pay" width={120} />

// After
import ApplePayLogo from 'staples-ui/dist/icons/logos/apple-pay'

<ApplePayLogo width={120} />
```

### Double icon

```jsx
// Before
import { DoubleIcon } from 'staples-ui/dist/components/Icon/DoubleIcon'

<DoubleIcon name="delivery-truck" size={24} />

// After
import DeliveryTruckIcon from 'staples-ui/dist/icons/delivery-truck'

<DeliveryTruckIcon size={24} />
```

### Custom-child DoubleIcon

Use `StackIcons` when migrating a `DoubleIcon` that layers caller-supplied child
icons, including children with different sizes. It replaces that custom-child
DoubleIcon scenario without loading a registry.

```jsx
import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'
import AutorestockLogoTopIcon from 'staples-ui/dist/icons/autorestock-logo-top'
import AutorestockLogoBottomIcon from 'staples-ui/dist/icons/autorestock-logo-bottom'

<StackIcons>
  <AutorestockLogoTopIcon size={50} />
  <AutorestockLogoBottomIcon size={42} />
</StackIcons>
```

## Migrate public component APIs

When a Staples UI component accepts a legacy icon-name prop and renders `Icon`
internally, add a direct-icon API without removing the legacy path. Choose the
new prop shape based on who owns the icon's appearance and behavior.

| Component responsibility | New prop shape | Example |
| --- | --- | --- |
| The component controls the icon's size, color, animation, or stateful behavior. | A component type: `PropTypes.elementType` | `icon={CartIcon}` |
| The component only places an icon and does not need to modify it. | A rendered element: `PropTypes.element` | `icon={<CartIcon size={24} color="brand" />}` |

`CircleIcon` uses a component type because it owns the icon's size, color,
animation, inversion, and hover behavior. `ProductHighlight` uses a rendered
element because consumers own the icon's appearance.

### Component-controlled icon: CircleIcon

```jsx
// Before
<CircleIcon
  name="cart"
  size={24}
  iconColor="color_white"
/>

// After
import CartIcon from 'staples-ui/dist/icons/cart'

<CircleIcon
  icon={CartIcon}
  size={24}
  iconColor="color_white"
/>
```

### Caller-configured icon: ProductHighlight

```jsx
// Before
<ProductHighlight
  name="ink-drops"
  color="color_black"
  size={52}
/>

// After
import InkDropsIcon from 'staples-ui/dist/icons/ink-drops'

<ProductHighlight
  icon={<InkDropsIcon color="color_black" size={52} />}
/>
```

### Caller-configured icon with animation: QuantityBadge

```jsx
// Before
<QuantityBadge
  name="cart"
  iconColor="color_white"
  animation="pulse"
/>

// After
import CartIcon from 'staples-ui/dist/icons/cart'

<QuantityBadge
  icon={<CartIcon
    animation="pulse"
    color="color_white"
    size={20}
  />}
/>
```

### Caller-configured title icon: Filter

```jsx
// Before
<Filter
  title="Delivery date"
  titleIconProps={{ name: 'calendar', color: 'blue', size: 16 }}
/>

// After
import CalendarIcon from 'staples-ui/dist/icons/calendar'

<Filter
  title="Delivery date"
  titleIcon={<CalendarIcon color="blue" size={16} />}
/>
```

### Component-controlled tile icon: VisualFilter

```jsx
// Before
<VisualFilter.Item label="Account" mediaType="icon" iconName="account" iconColor="blue" />

// After
import AccountIcon from 'staples-ui/dist/icons/account'
<VisualFilter.Item label="Account" mediaType="icon" icon={AccountIcon} iconColor="blue" />
```

For every component API migration:

1. Add `icon` and give it precedence over legacy icon props.
2. Retain the legacy props as fallbacks and mark each replaced prop with JSDoc
   `@deprecated` so IDEs discourage new usage.
3. Preserve legacy rendering when `icon` is absent.
4. Update focused tests for the direct path, direct-path precedence, and legacy
   compatibility.
5. Update the component's Storybook example and AI component documentation.
6. Add a component-specific staged release note when the public API changes;
   do not add one for mechanical internal call-site replacements.


### Other public icon APIs

| Component | Deprecated input | Direct replacement |
| --- | --- | --- |
| Dropdown (delivery variant) | deliveryIcon | icon={UnionIcon} |
| SingleDatePicker (delivery variant) | deliveryIcon | icon={DeliveryVehicleIcon} |
| Selector (icon variant) | options[].value icon name | options[].icon: AccountIcon (keep label) |
| Quantity | pricingGroup[].icon string, iconSize, iconColor | icon: <DeliveryTruckIcon size={14} color="brand" /> |
| ToggleIcon | name, icons, colors, size | Two direct child elements with size/color; preserve namedStates and onClickHandler |

Selector color options still use value; that usage is not deprecated. ToggleIcon
derives its dimensions from the active child's size when its own size is omitted.
When replacing a named toggle, copy its namedStates so callback values stay the same
(for example, play uses ['play', 'pause']).

### Numeric icon and unknown names

The text-based number icon has a direct module too:

```jsx
import NumberIcon from 'staples-ui/dist/icons/number'

// Replaces <Icon name="number" size={40}>4.5</Icon>
<NumberIcon size={40}>4.5</NumberIcon>
```

Use the shipped dist/icons/migration-map.json as the complete inventory. Do not
invent paths for unknown names. For application-owned dynamic names, build an
explicit map of direct imports and use NoImageIcon from dist/icons/no-image when
you need the legacy unknown-name fallback. The broken legacy alias papersize has
no direct module; choose the intended artwork explicitly.

### Bundle compatibility boundary

Using the built package in a production-mode benchmark, account, cart, search, close,
check, and the Staples logo produced 259 kB of icon-related gzip-compressed JavaScript
through the legacy APIs and 26 kB through direct imports: about 233 kB, or 90%, less
to download. The legacy path bundled 327 icon and 20 logo definitions; the direct
path bundled only the six requested definitions. Shaving nearly a quarter-megabyte of
compressed JavaScript from the primary bundle is a meaningful reduction in first-load
download, parsing, and execution work. Exact first-load savings depend on application
chunking because icons used by shared layouts or above-the-fold components may be
grouped into a common bundle that loads on every route.

Direct icon modules and StackIcons do not import the icon registry. Wrappers that
retain arbitrary legacy name props (CircleIcon, ProductHighlight, QuantityBadge,
Filter, VisualFilter, Selector, Quantity, ToggleIcon, and delivery controls) still
statically import the legacy fallback. Passing a direct icon changes rendering but
does not by itself remove that registry from a consumer bundle. Measure the final
application bundle before claiming that the complete registry has been removed.

## Guardrails

- Do not add or import an icons barrel; it would reintroduce all icon definitions.
- Do not import `StaticIcon` or raw definition JSON in consumer code. Those are
  implementation details.
- Preserve sizing, color, animation, title, `aria-*`, and other existing props.
- Keep aliases and rotations mapped through the generated migration map; they share
  canonical artwork intentionally.
- Do not use registry-backed name-based components. Render direct modules from the
  existing UI-state condition instead.
- Do not assume every wrapper should accept the same `icon` prop shape; use the
  public component API rules above.

## Verify

Confirm each migrated icon still renders correctly in its theme and state, retains
its accessible name, and has no animation regression. Compare the production bundle
when completing a repository-wide migration. Mark the Status Tracker's **Individual
Icon Imports** column complete only when every icon use is direct, including icons
selected by UI state.
