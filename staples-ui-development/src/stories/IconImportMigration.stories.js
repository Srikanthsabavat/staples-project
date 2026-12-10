import React from 'react'
import styled from 'styled-components'
import { IconCatalog } from '../doc-components/IconCatalog'
import { GuidePage, GuideHero, GuideNavigation, GuideSection } from '../doc-components/MigrationGuide'
import { tokens } from '../styles/tokens'
import { storybookRoutePaths } from './storybookRoutes'

const Example = styled.details`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 8px;
  margin: 12px 0;
  background: ${tokens.background_primary};
  summary { cursor: pointer; padding: 16px 20px; font-weight: 700; }
  &[open] summary { border-bottom: 1px solid ${tokens.color_border_primary}; }
`
const ExampleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 16px;
  padding: 20px;
  > div { min-width: 0; }
`
const Code = styled.pre`
  border-radius: 6px;
  background: ${tokens.color_gray_100};
  padding: 16px;
  font-size: 13px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`
const Notice = styled.aside`
  background: ${tokens.color_gray_100};
  border-left: 4px solid ${tokens.color_blue_700};
  border-radius: 6px;
  padding: 16px 20px;
  margin: 24px 0;
  p { margin: 4px 0; }
`

const legacyExample = `import { Icon } from 'staples-ui/dist/components/Icon/Icon'

<Icon name="account" size={24} title="Account" />`

const directExample = `import AccountIcon from 'staples-ui/dist/icons/account'

<AccountIcon size={24} title="Account" />`

const legacyLogoExample = `import { Logo } from 'staples-ui/dist/components/Icon/Logo'

<Logo name="apple-pay" width={120} />`

const directLogoExample = `import ApplePayLogo from 'staples-ui/dist/icons/logos/apple-pay'

<ApplePayLogo width={120} />`

const legacyDoubleExample = `import { DoubleIcon } from 'staples-ui/dist/components/Icon/DoubleIcon'

<DoubleIcon name="delivery-truck" size={24} />`

const directDoubleExample = `import DeliveryTruckIcon from 'staples-ui/dist/icons/delivery-truck'

<DeliveryTruckIcon size={24} />`

const legacyStackExample = `import { DoubleIcon } from 'staples-ui/dist/components/Icon/DoubleIcon'
import { Icon } from 'staples-ui/dist/components/Icon/Icon'

<DoubleIcon>
  <Icon name="autorestock-logo-top" size={50} />
  <Icon name="autorestock-logo-bottom" size={42} />
</DoubleIcon>`

const directStackExample = `import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'
import AutorestockLogoTopIcon from 'staples-ui/dist/icons/autorestock-logo-top'
import AutorestockLogoBottomIcon from 'staples-ui/dist/icons/autorestock-logo-bottom'

<StackIcons>
  <AutorestockLogoTopIcon size={50} />
  <AutorestockLogoBottomIcon size={42} />
</StackIcons>`

const legacyControlledComponentExample = `<CircleIcon
  name="cart"
  size={24}
  iconColor="color_white"
/>`

const controlledComponentExample = `import CartIcon from 'staples-ui/dist/icons/cart'

// CircleIcon owns the icon's size, color, animation, and stateful behavior.
<CircleIcon
  icon={CartIcon}
  size={24}
  iconColor="color_white"
/>`

const legacyCallerConfiguredComponentExample = `<ProductHighlight
  name="ink-drops"
  color="color_black"
  size={52}
/>`

const callerConfiguredComponentExample = `import InkDropsIcon from 'staples-ui/dist/icons/ink-drops'

// ProductHighlight only places the icon; the caller configures it.
<ProductHighlight
  icon={<InkDropsIcon color="color_black" size={52} />}
/>`

const legacyQuantityBadgeExample = `<QuantityBadge
  name="cart"
  iconColor="color_white"
  animation="pulse"
/>`

const quantityBadgeExample = `import CartIcon from 'staples-ui/dist/icons/cart'

<QuantityBadge
  icon={<CartIcon
    animation="pulse"
    color="color_white"
    size={20}
  />}
/>`

const legacyToggleIconExample = `<ToggleIcon
  name="custom"
  icons={['check-circle', 'decline']}
  colors={['color_green_600', 'color_red_600']}
  size={50}
/>`

const toggleIconExample = `import CheckCircleIcon from 'staples-ui/dist/icons/check-circle'
import DeclineIcon from 'staples-ui/dist/icons/decline'

// Keep namedStates when callbacks depend on these values.
<ToggleIcon namedStates={['accept', 'decline']}>
  <CheckCircleIcon color="color_green_600" size={50} />
  <DeclineIcon color="color_red_600" size={50} />
</ToggleIcon>`

const legacyQuantityPricingIconExample = `<Quantity
  showPricing
  pricingGroup={[
    { from: 1, icon: 'delivery-truck', message: 'Delivery only', iconSize: 14, iconColor: 'brand' },
  ]}
/>`

const quantityPricingIconExample = `import DeliveryTruckIcon from 'staples-ui/dist/icons/delivery-truck'

<Quantity
  showPricing
  pricingGroup={[
    // Move iconSize and iconColor onto the rendered icon.
    { from: 1, icon: <DeliveryTruckIcon color="brand" size={14} />, message: 'Delivery only' },
  ]}
/>`

const legacyFilterTitleIconExample = `<Filter
  title="Delivery date"
  titleIconProps={{ name: 'calendar', color: 'blue', size: 16 }}
/>`

const filterTitleIconExample = `import CalendarIcon from 'staples-ui/dist/icons/calendar'

<Filter
  title="Delivery date"
  titleIcon={<CalendarIcon color="blue" size={16} />}
/>`

const legacyVisualFilterIconExample = `<VisualFilter.Item
  label="Account"
  mediaType="icon"
  iconName="account"
  iconColor="blue"
/>`

const visualFilterIconExample = `import AccountIcon from 'staples-ui/dist/icons/account'

<VisualFilter.Item
  label="Account"
  mediaType="icon"
  icon={AccountIcon}
  iconColor="blue"
/>`

const legacyDeliveryButtonIconExample = `<DeliveryButton
  deliveryIcon="delivery-vehicle"
/>`

const deliveryButtonIconExample = `import DeliveryVehicleIcon from 'staples-ui/dist/icons/delivery-vehicle'

<DeliveryButton icon={DeliveryVehicleIcon} />`

const legacyDeliveryDropdownIconExample = `<Dropdown
  dropDownType="delivery"
  deliveryIcon="union"
/>`

const deliveryDropdownIconExample = `import UnionIcon from 'staples-ui/dist/icons/union'

<Dropdown
  dropDownType="delivery"
  icon={UnionIcon}
/>`

const legacyDeliveryDatePickerIconExample = `<SingleDatePicker
  singleDatePickerType="delivery"
  deliveryIcon="delivery-vehicle"
/>`

const deliveryDatePickerIconExample = `import DeliveryVehicleIcon from 'staples-ui/dist/icons/delivery-vehicle'

<SingleDatePicker
  singleDatePickerType="delivery"
  icon={DeliveryVehicleIcon}
/>`

const legacySelectorIconExample = `<Selector
  variant="icon"
  options={[{ value: 'shirt', label: 'Shirt' }]}
/>`

const selectorIconExample = `import ShirtIcon from 'staples-ui/dist/icons/shirt'

<Selector
  variant="icon"
  options={[{ icon: ShirtIcon, label: 'Shirt', value: 'shirt' }]}
/>`

const legacyDynamicExample = `import { Icon } from 'staples-ui/dist/components/Icon/Icon'

<Arrow>
  <Icon name={isOpen ? 'caret-up' : 'caret-down'} size={14} />
</Arrow>`

const dynamicExample = `import CaretDownIcon from 'staples-ui/dist/icons/caret-down'
import CaretUpIcon from 'staples-ui/dist/icons/caret-up'

// Keep the existing UI-state condition and render direct icon components.
<Arrow>
  {isOpen ? <CaretUpIcon size={14} /> : <CaretDownIcon size={14} />}
</Arrow>`


const importExamples = [
  ['Icon', legacyExample, directExample],
  ['Logo', legacyLogoExample, directLogoExample],
  ['Named double icon', legacyDoubleExample, directDoubleExample],
  ['Layered icons: DoubleIcon to StackIcons', legacyStackExample, directStackExample],
  ['Numeric icon', '<Icon name="number" size={40}>4.5</Icon>', "import NumberIcon from 'staples-ui/dist/icons/number'\n\n<NumberIcon size={40}>4.5</NumberIcon>"],
]
const componentExamples = [
  ['CircleIcon: component type', legacyControlledComponentExample, controlledComponentExample],
  ['ProductHighlight: rendered element', legacyCallerConfiguredComponentExample, callerConfiguredComponentExample],
  ['QuantityBadge: rendered element', legacyQuantityBadgeExample, quantityBadgeExample],
  ['ToggleIcon: two direct children', legacyToggleIconExample, toggleIconExample],
  ['Quantity: pricing icons', legacyQuantityPricingIconExample, quantityPricingIconExample],
  ['Filter: title icon', legacyFilterTitleIconExample, filterTitleIconExample],
  ['VisualFilter.Item: component type', legacyVisualFilterIconExample, visualFilterIconExample],
  ['Selector: option icons', legacySelectorIconExample, selectorIconExample],
  ['Delivery Dropdown: component type', legacyDeliveryDropdownIconExample, deliveryDropdownIconExample],
  ['Delivery SingleDatePicker: component type', legacyDeliveryDatePickerIconExample, deliveryDatePickerIconExample],
  ['DeliveryButton: component type', legacyDeliveryButtonIconExample, deliveryButtonIconExample],
]

const Examples = ({ items }) => items.map(([title, before, after]) => (
  <Example
    key={title}
  >
    <summary>
      {title}
    </summary>
    <ExampleGrid>
      <div>
        <h3>
          Before · deprecated
        </h3>
        <Code>
          {before}
        </Code>
      </div>
      <div>
        <h3>
          After · direct import
        </h3>
        <Code>
          {after}
        </Code>
      </div>
    </ExampleGrid>
  </Example>
))

const IconImportMigrationPage = () => (
  <GuidePage>
    <GuideHero>
      <a
        href={storybookRoutePaths.migrationOverview}
      >
        All migration guides
      </a>
      <h1>
        Individual icon imports
      </h1>
      <p>
        Import only the icons and logos you use. Replace name-based Icon, DoubleIcon, and Logo usages with individual modules, then migrate the components that accept legacy icon names.
      </p>
      <GuideNavigation
        aria-label="Icon migration sections"
      >
        <a
          href="#import-finder"
          target="_self"
        >
          Find an import
        </a>
        <a
          href="#replace-imports"
          target="_self"
        >
          Replace imports
        </a>
        <a
          href="#component-apis"
          target="_self"
        >
          Component props
        </a>
        <a
          href="#verify-icons"
          target="_self"
        >
          Final checks
        </a>
        <a
          href={storybookRoutePaths.iconImportsAiMigration}
        >
          AI migration guide
        </a>
      </GuideNavigation>
    </GuideHero>
    <GuideSection
      id="import-finder"
      aria-labelledby="import-finder-heading"
    >
      <h2
        id="import-finder-heading"
      >
        Find your direct import
      </h2>
      <p>
        Search the name already used in your application. Copy the import, remove the name prop, and keep your existing size, color, animation, and accessible label.
      </p>
      <IconCatalog />
    </GuideSection>
    <GuideSection
      id="replace-imports"
    >
      <h2>
        1. Replace name-based imports
      </h2>
      <p>
        Choose the pattern you use. Default imports avoid guessing generated component names. Use the finder for aliases and naming exceptions.
      </p>
      <Examples
        items={importExamples}
      />
      <Examples
        items={[[
          'Icons that change with UI state',
          legacyDynamicExample,
          dynamicExample,
        ]]}
      />
    </GuideSection>
    <GuideSection
      id="component-apis"
    >
      <h2>
        2. Migrate component icon props
      </h2>
      <p>
        Pass a component type when Staples UI controls its appearance, or a rendered element when you configure it. Direct props take precedence over deprecated names.
      </p>
      <Examples
        items={componentExamples}
      />
    </GuideSection>
    <GuideSection
      id="verify-icons"
    >
      <h2>
        3. Verify and record progress
      </h2>
      <ul>
        <li>
          Search for remaining Icon, DoubleIcon, and Logo imports, including state-driven icons and wrapper props.
        </li>
        <li>
          Check size, color, themes, animation, disabled states, accessible names, and keyboard interaction.
        </li>
        <li>
          Run regression tests and compare the production bundle. Avoid package-root or icon-barrel imports.
        </li>
        <li>
          Use the direct no-image icon for an intentional fallback. The broken legacy papersize alias has no direct module; choose the intended icon or logo explicitly.
        </li>
      </ul>
      <Notice>
        <strong>
          Why this migration matters
        </strong>
        <p>
          In a production bundle benchmark using account, cart, search, close, check, and the Staples logo, direct imports reduced the icon-related gzip bundle from 259 kB to 26 kB: about 233 kB, or 90%, less to download. The legacy path bundled 327 icon and 20 logo definitions; the direct path bundled only the six requested definitions. Shaving nearly a quarter-megabyte of compressed JavaScript from the primary bundle is a meaningful reduction in first-load download, parsing, and execution work. Exact first-load savings depend on application chunking because icons used by shared layouts or above-the-fold components may be grouped into a common bundle that loads on every route.
        </p>
        <p>
          Direct modules and StackIcons do not import a registry, but legacy exports remain supported. A component with an arbitrary name fallback still imports its legacy registry even when you pass a direct icon, so remove every reachable name-based usage before recording the migration complete.
        </p>
      </Notice>
      <a
        href={storybookRoutePaths.overviewStatusTracker}
      >
        Update your application in the migration tracker →
      </a>
    </GuideSection>
  </GuidePage>
)

export const IconImportMigration = () => <IconImportMigrationPage />

export default {
  title: 'Documentation/Migrations/Icon Imports',
  component: IconImportMigrationPage,
  tags: ['!autodocs', 'internal'],
}
