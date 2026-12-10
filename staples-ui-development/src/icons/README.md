# Individual icon imports

Use an individual icon module for every icon and logo. Each module
loads one SVG definition and accepts the existing `Icon` appearance, animation, and
accessibility props except for `name`.

```jsx
import AccountIcon from 'staples-ui/dist/icons/account'

;<AccountIcon
  size={24}
  color="brand"
  title="Account"
/>
```

The module filename normally matches the existing icon name. The default export is
also available:

```jsx
import AccountIcon from 'staples-ui/dist/icons/account'
```

## Migration path convention

For every supported literal legacy name, keep the name exactly as written and use it
as the final import path segment:

```jsx
// <Icon name="print-services" />
import PrintServicesIcon from 'staples-ui/dist/icons/print-services'

// <Logo name="apple-pay" />
import ApplePayLogo from 'staples-ui/dist/icons/logos/apple-pay'
```

This applies to hyphens, underscores, and existing capitalization. Prefer default
imports so consumers do not need to derive the generated PascalCase component name.

Use the map for these naming exceptions:

| Legacy name | Direct import | Generated component |
| --- | --- | --- |
| `1099` | `staples-ui/dist/icons/1099` | `Price1099Icon` |
| `sign-in or register` | `staples-ui/dist/icons/sign-in-or-register` | `SignInOrRegisterIcon` |
| `Staples Protection & Support` | `staples-ui/dist/icons/staples-protection-and-support` | `StaplesProtectionSupportIcon` |

Oversize logo definitions have individual modules under `icons/logos`:

```jsx
import ApplePayLogo from 'staples-ui/dist/icons/logos/apple-pay'

;<ApplePayLogo width={120} />
```

When the icon changes with UI state, import each direct icon and render it in the
existing condition:

```jsx
import CaretDownIcon from 'staples-ui/dist/icons/caret-down'
import CaretUpIcon from 'staples-ui/dist/icons/caret-up'

<Arrow>
  {isOpen ? <CaretUpIcon size={14} /> : <CaretDownIcon size={14} />}
</Arrow>
```

Do not add an `index.js` barrel to this directory because importing that barrel would
bring every definition back into the consumer bundle.

For a `DoubleIcon` that layers caller-supplied children, use `StackIcons` with
direct modules. It supports different child sizes without loading the icon registry:

```jsx
import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'
import AutorestockLogoTopIcon from 'staples-ui/dist/icons/autorestock-logo-top'
import AutorestockLogoBottomIcon from 'staples-ui/dist/icons/autorestock-logo-bottom'

<StackIcons>
  <AutorestockLogoTopIcon size={50} />
  <AutorestockLogoBottomIcon size={42} />
</StackIcons>
```

## Component API migrations

When changing a public component that currently accepts an icon name, keep the
legacy prop as a deprecated fallback and add an `icon` prop. Use a component type
(`icon={AccountIcon}`) when the wrapper controls icon size, color, animation, or
state; use a rendered element (`icon={<AccountIcon size={24} />}`) when callers
should configure the icon themselves. See
`ai-component-docs/icon-import-migration.md` for the required compatibility,
testing, documentation, and release-note steps.

```jsx
// Component-controlled icon: before and after
<CircleIcon name="cart" size={24} iconColor="color_white" />

import CartIcon from 'staples-ui/dist/icons/cart'
<CircleIcon icon={CartIcon} size={24} iconColor="color_white" />

// Caller-configured icon: before and after
<ProductHighlight name="ink-drops" color="color_black" size={52} />

import InkDropsIcon from 'staples-ui/dist/icons/ink-drops'
<ProductHighlight icon={<InkDropsIcon color="color_black" size={52} />} />

// Caller-configured icon with animation: before and after
<QuantityBadge name="cart" iconColor="color_white" animation="pulse" />

import CartIcon from 'staples-ui/dist/icons/cart'
<QuantityBadge icon={<CartIcon animation="pulse" color="color_white" size={20} />} />

// Caller-configured title icon: before and after
<Filter title="Delivery date" titleIconProps={{ name: 'calendar', color: 'blue', size: 16 }} />

import CalendarIcon from 'staples-ui/dist/icons/calendar'
<Filter title="Delivery date" titleIcon={<CalendarIcon color="blue" size={16} />} />

// Component-controlled tile icon: before and after
<VisualFilter.Item label="Account" mediaType="icon" iconName="account" iconColor="blue" />

import AccountIcon from 'staples-ui/dist/icons/account'
<VisualFilter.Item label="Account" mediaType="icon" icon={AccountIcon} iconColor="blue" />
```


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

## Migrating existing usages

The Storybook **Individual Icon Import Migration** page provides copyable migration
examples and a searchable catalog of direct imports.

## Adding an icon

For a normal icon, provide the exported definition JSON and a lowercase kebab-case
public name. The command copies the definition, registers it in the manifest, and
regenerates the modules, registries, migration map, and Storybook catalog metadata:

```sh
npm run icons:add -- order-history ./order-history.json
```

For an oversize logo, select the logo category:

```sh
npm run icons:add -- partner-logo ./partner-logo.json oversize
```

Run `npm run icons:add -- help` for the full usage. Exceptional filename or
component-name overrides are also available when calling the Node script directly.
The command rejects duplicate names, modules, and components; validates the basic
SVG definition shape; and rolls back the source registration when generation fails.
Afterward, review the artwork in Storybook and add the icon change to the staged
release notes.

Aliases, rotations, and composite icons intentionally remain explicit. Add their
small reference definition in the appropriate `src/styles/icons` category, register
it in `src/styles/icons/manifest.json`, and run:

```sh
npm run icons:generate
npm run icons:check
```

The generator maintains the split icon and logo registries, the backwards-compatible
`styles/svg` exports, and the direct component modules. Rotated and renamed definition
files contain only `source` and optional override metadata; do not copy SVG paths into
them.
