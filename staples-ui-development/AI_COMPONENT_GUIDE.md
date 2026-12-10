# UXE AI Component Guide

This is the lightweight entry file for AI tools integrating with the UXE component library.

This package is installed directly under:

```txt
node_modules/staples-ui
```

The detailed generated docs live in:

```txt
node_modules/staples-ui/ai-component-docs
```

## How AI Should Use This

1. Use this file first to identify the component, form integration, or token area you need.
2. For form integrations, open `node_modules/staples-ui/ai-component-docs/forms.md`.
3. For design values, open `node_modules/staples-ui/ai-component-docs/tokens.md`.
4. For component usage, open the matching component doc from `node_modules/staples-ui/ai-component-docs`.
5. Use the documented direct source import, props, and example.
6. Do not import components from the package barrel, such as `import { Button } from 'staples-ui'`.
7. Do not invent props that are not documented.
8. Prefer staples-ui components over raw HTML.
9. Prefer staples-ui tokens over raw colors, fonts, and custom styles.
10. Preserve accessibility props and keyboard behavior.
11. If a detailed doc cannot be opened, use this index only as a fallback and avoid guessing.

## Import Rule

Always import components from their direct dist path to preserve tree shaking.

Good:

```js
import { Button } from 'staples-ui/dist/components/Button/Button'
```

Avoid:

```js
import { Button } from 'staples-ui'
```

### Icon Import Rule

When an `Icon` or `Logo` name is known at build time, use the corresponding individual
module from `staples-ui/dist/icons`. The name-based
`Icon`, `DoubleIcon`, and `Logo` components are deprecated because they load their
complete registries. When the icon changes with UI state, import the direct icons and
render them in the existing condition.

For a safe, repeatable code-migration procedure and before/after examples, read:

```txt
node_modules/staples-ui/ai-component-docs/icon-import-migration.md
```

For normal literal names, the import path keeps the legacy name exactly: use
`dist/icons/<icon-name>` for `Icon` and `dist/icons/logos/<logo-name>` for `Logo`.
The numeric legacy name `1099` uses the `Price1099Icon` component name. Two legacy names
use readable kebab-case modules: `sign-in or register` becomes `sign-in-or-register`,
and `Staples Protection & Support` becomes `staples-protection-and-support`. Prefer
default imports so generated component-name capitalization is irrelevant.

```js
import AccountIcon from 'staples-ui/dist/icons/account'
```

### Dynamic Font Migration Rule

For a repeatable procedure for migrating brand-font CSS, including when to use a
face-specific mixin versus `font_base` with a numeric weight, read:

```txt
node_modules/staples-ui/ai-component-docs/dynamic-font-files-migration.md
```

Do not write the Motiva font stack directly in application Sass. Use a Staples UI
font mixin and follow the guide's decision rules; combining a face-specific mixin
such as
`font_bold` with `font-weight: 700` is not the same as using
`font_base` with `font-weight: 700`.

## Form Rule

When integrating staples-ui form elements inside Formik forms, prefer the Formik wrapper/integration component. Do not manually wire Formik value, touched, error, and onChange unless the wrapper does not support the use case.

Detailed form integration docs:

```txt
node_modules/staples-ui/ai-component-docs/forms.md
```

## Token Rules

Detailed token docs:

```txt
node_modules/staples-ui/ai-component-docs/tokens.md
```

- Prefer exported staples-ui tokens before raw CSS values.
- Prefer contextual tokens over base tokens when the token describes the UI role, such as text, background, border, icon, typography style, or elevation role.
- Prefer base tokens only when no contextual token matches the design intent.
- Prefer color tokens instead of raw hex colors.
- Prefer typography style tokens instead of deprecated typography helpers. JavaScript typography style tokens are objects and can be spread into style objects or returned from styled-components interpolations.
- For one JavaScript token entry point, import `{ tokens }` from `staples-ui/dist/styles/tokens/tokens`.
- For one SCSS token entry point, import `staples-ui/dist/styles/tokens/tokens.scss`.
- Load CSS custom property definitions once from `staples-ui/dist/styles/tokens/tokens.css`, or render `ResetCSS` once near the application root when using the ele-ui foundation styles.
- JavaScript and SCSS token exports resolve to raw token values for runtime compatibility; use the CSS custom-property file when styling plain CSS with `var(--sui-...)`.
- Do not invent token names.

## Component Index

| Component | Direct Import | Detailed Doc |
|---|---|---|
| `Accordion` | `import { Accordion } from 'staples-ui/dist/components/Accordion/Accordion'` | `node_modules/staples-ui/ai-component-docs/accordion.md` |
| `Badge` | `import { Badge } from 'staples-ui/dist/components/Badge/Badge'` | `node_modules/staples-ui/ai-component-docs/badge.md` |
| `BottomSheet` | `import BottomSheet from 'staples-ui/dist/components/BottomSheet/BottomSheet'` | `node_modules/staples-ui/ai-component-docs/bottom-sheet.md` |
| `BreadBox` | `import { BreadBox } from 'staples-ui/dist/components/BreadBox/BreadBox'` | `node_modules/staples-ui/ai-component-docs/bread-box.md` |
| `Breadcrumbs` | `import { Breadcrumbs } from 'staples-ui/dist/components/Breadcrumbs/Breadcrumbs'` | `node_modules/staples-ui/ai-component-docs/breadcrumbs.md` |
| `Breakpoint` | `import { Breakpoint } from 'staples-ui/dist/components/Breakpoint/Breakpoint'` | `node_modules/staples-ui/ai-component-docs/breakpoint.md` |
| `Button` | `import { Button } from 'staples-ui/dist/components/Button/Button'` | `node_modules/staples-ui/ai-component-docs/button.md` |
| `Card` | `import { Card } from 'staples-ui/dist/components/Card/Card'` | `node_modules/staples-ui/ai-component-docs/card.md` |
| `Carousel` | `import { Carousel } from 'staples-ui/dist/components/OffsetCarousel/Carousel'` | `node_modules/staples-ui/ai-component-docs/carousel.md` |
| `CarouselTitle` | `import { CarouselTitle } from 'staples-ui/dist/components/OffsetCarousel/CarouselTitle'` | `node_modules/staples-ui/ai-component-docs/carousel-title.md` |
| `CheckBox` | `import { CheckBox } from 'staples-ui/dist/components/CheckBox/CheckBox'` | `node_modules/staples-ui/ai-component-docs/check-box.md` |
| `CircleIcon` | `import { CircleIcon } from 'staples-ui/dist/components/Icon/CircleIcon'` | `node_modules/staples-ui/ai-component-docs/circle-icon.md` |
| `Column` | `import { Column } from 'staples-ui/dist/components/Grid/Grid'` | `node_modules/staples-ui/ai-component-docs/column.md` |
| `Container` | `import { Container } from 'staples-ui/dist/components/Grid/Grid'` | `node_modules/staples-ui/ai-component-docs/container.md` |
| `CustomBadge` | `import { CustomBadge } from 'staples-ui/dist/components/CustomBadge/CustomBadge'` | `node_modules/staples-ui/ai-component-docs/custom-badge.md` |
| `DoubleIcon` | `import { DoubleIcon } from 'staples-ui/dist/components/Icon/DoubleIcon'` | `node_modules/staples-ui/ai-component-docs/double-icon.md` |
| `Drawer` | `import { Drawer } from 'staples-ui/dist/components/Drawer/Drawer'` | `node_modules/staples-ui/ai-component-docs/drawer.md` |
| `Dropdown` | `import { Dropdown } from 'staples-ui/dist/components/Dropdown/Dropdown'` | `node_modules/staples-ui/ai-component-docs/dropdown.md` |
| `Droplet` | `import { Droplet } from 'staples-ui/dist/components/Droplet/Droplet'` | `node_modules/staples-ui/ai-component-docs/droplet.md` |
| `DropletHighlight` | `import { DropletHighlight } from 'staples-ui/dist/components/Droplet/DropletHighlight'` | `node_modules/staples-ui/ai-component-docs/droplet-highlight.md` |
| `ErrorMessage` | `import { ErrorMessage } from 'staples-ui/dist/components/ErrorMessage/ErrorMessage'` | `node_modules/staples-ui/ai-component-docs/error-message.md` |
| `ErrorPage` | `import { ErrorPage } from 'staples-ui/dist/components/ErrorPage/ErrorPage'` | `node_modules/staples-ui/ai-component-docs/error-page.md` |
| `Filter` | `import { Filter } from 'staples-ui/dist/components/Filter/Filter'` | `node_modules/staples-ui/ai-component-docs/filter.md` |
| `FlexContainer` | `import { FlexContainer } from 'staples-ui/dist/components/FlexContainer/FlexContainer'` | `node_modules/staples-ui/ai-component-docs/flex-container.md` |
| `FormikElement` | `import { FormikElement } from 'staples-ui/dist/components/Formik/FormikElement'` | `node_modules/staples-ui/ai-component-docs/formik-element.md` |
| `FormikWrapper` | `import { FormikWrapper } from 'staples-ui/dist/components/Formik/FormikWrapper'` | `node_modules/staples-ui/ai-component-docs/formik-wrapper.md` |
| `HeroCarousel` | `import { HeroCarousel } from 'staples-ui/dist/components/HeroCarousel/HeroCarousel'` | `node_modules/staples-ui/ai-component-docs/hero-carousel.md` |
| `HorizontalCarousel` | `import { HorizontalCarousel } from 'staples-ui/dist/components/Carousel/HorizontalCarousel'` | `node_modules/staples-ui/ai-component-docs/horizontal-carousel.md` |
| `Icon` | `import { Icon } from 'staples-ui/dist/components/Icon/Icon'` | `node_modules/staples-ui/ai-component-docs/icon.md` |
| `Image` | `import { Image } from 'staples-ui/dist/components/Image/Image'` | `node_modules/staples-ui/ai-component-docs/image.md` |
| `ImageCarousel` | `import { ImageCarousel } from 'staples-ui/dist/components/Carousel/ImageCarousel/ImageCarousel'` | `node_modules/staples-ui/ai-component-docs/image-carousel.md` |
| `Label` | `import { Label } from 'staples-ui/dist/components/Label/Label'` | `node_modules/staples-ui/ai-component-docs/label.md` |
| `LinearThermometer` | `import { LinearThermometer } from 'staples-ui/dist/components/LinearThermometer/LinearThermometer'` | `node_modules/staples-ui/ai-component-docs/linear-thermometer.md` |
| `Link` | `import { Link } from 'staples-ui/dist/components/Link/Link'` | `node_modules/staples-ui/ai-component-docs/link.md` |
| `LocationSearchInput` | `import { LocationSearchInput } from 'staples-ui/dist/components/LocationSearchInput/LocationSearchInput'` | `node_modules/staples-ui/ai-component-docs/location-search-input.md` |
| `Logo` | `import { Logo } from 'staples-ui/dist/components/Icon/Logo'` | `node_modules/staples-ui/ai-component-docs/logo.md` |
| `Modal` | `import { Modal } from 'staples-ui/dist/components/Modal/Modal'` | `node_modules/staples-ui/ai-component-docs/modal.md` |
| `NotificationBubble` | `import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble'` | `node_modules/staples-ui/ai-component-docs/notification-bubble.md` |
| `OffsetCarousel` | `import { OffsetCarousel } from 'staples-ui/dist/components/OffsetCarousel/OffsetCarousel'` | `node_modules/staples-ui/ai-component-docs/offset-carousel.md` |
| `OptionPicker` | `import { OptionPicker } from 'staples-ui/dist/components/OptionPicker/OptionPicker'` | `node_modules/staples-ui/ai-component-docs/option-picker.md` |
| `Pagination` | `import { Pagination } from 'staples-ui/dist/components/Pagination/Pagination'` | `node_modules/staples-ui/ai-component-docs/pagination.md` |
| `Popover` | `import { Popover } from 'staples-ui/dist/components/Popover/Popover'` | `node_modules/staples-ui/ai-component-docs/popover.md` |
| `ProductHighlight` | `import { ProductHighlight } from 'staples-ui/dist/components/Icon/ProductHighlight'` | `node_modules/staples-ui/ai-component-docs/product-highlight.md` |
| `ProgressIndicator` | `import { ProgressIndicator } from 'staples-ui/dist/components/ProgressIndicator/ProgressIndicator'` | `node_modules/staples-ui/ai-component-docs/progress-indicator.md` |
| `Quantity` | `import { Quantity } from 'staples-ui/dist/components/Quantity/Quantity'` | `node_modules/staples-ui/ai-component-docs/quantity.md` |
| `QuantityBadge` | `import { QuantityBadge } from 'staples-ui/dist/components/Icon/QuantityBadge'` | `node_modules/staples-ui/ai-component-docs/quantity-badge.md` |
| `RadialThermometer` | `import { RadialThermometer } from 'staples-ui/dist/components/RadialThermometer/RadialThermometer'` | `node_modules/staples-ui/ai-component-docs/radial-thermometer.md` |
| `Radio` | `import { Radio } from 'staples-ui/dist/components/Radio/Radio'` | `node_modules/staples-ui/ai-component-docs/radio.md` |
| `RangeDatePicker` | `import { RangeDatePicker } from 'staples-ui/dist/components/DatePicker/RangeDatePicker'` | `node_modules/staples-ui/ai-component-docs/range-date-picker.md` |
| `Rating` | `import { Rating } from 'staples-ui/dist/components/Rating/Rating'` | `node_modules/staples-ui/ai-component-docs/rating.md` |
| `ResponsiveImage` | `import { ResponsiveImage } from 'staples-ui/dist/components/ResponsiveImage/ResponsiveImage'` | `node_modules/staples-ui/ai-component-docs/responsive-image.md` |
| `Row` | `import { Row } from 'staples-ui/dist/components/Grid/Grid'` | `node_modules/staples-ui/ai-component-docs/row.md` |
| `SegmentedControls` | `import SegmentedControls from 'staples-ui/dist/components/SegmentedControls/SegmentedControls'` | `node_modules/staples-ui/ai-component-docs/segmented-controls.md` |
| `Selector` | `import { Selector } from 'staples-ui/dist/components/Selector/Selector'` | `node_modules/staples-ui/ai-component-docs/selector.md` |
| `SingleDatePicker` | `import { SingleDatePicker } from 'staples-ui/dist/components/DatePicker/SingleDatePicker'` | `node_modules/staples-ui/ai-component-docs/single-date-picker.md` |
| `Spinner` | `import { Spinner } from 'staples-ui/dist/components/Animations/Spinner'` | `node_modules/staples-ui/ai-component-docs/spinner.md` |
| `StackIcons` | `import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'` | `node_modules/staples-ui/ai-component-docs/stack-icons.md` |
| `StickyContainer` | `import { StickyContainer } from 'staples-ui/dist/components/StickyContainer/StickyContainer'` | `node_modules/staples-ui/ai-component-docs/sticky-container.md` |
| `SubSearch` | `import { SubSearch } from 'staples-ui/dist/components/SubSearch/SubSearch'` | `node_modules/staples-ui/ai-component-docs/sub-search.md` |
| `Swipe` | `import { Swipe } from 'staples-ui/dist/components/Swipe/Swipe'` | `node_modules/staples-ui/ai-component-docs/swipe.md` |
| `Table` | `import { Table } from 'staples-ui/dist/components/Table/Table'` | `node_modules/staples-ui/ai-component-docs/table.md` |
| `Tabs` | `import { Tabs } from 'staples-ui/dist/components/Tabs/Tabs'` | `node_modules/staples-ui/ai-component-docs/tabs.md` |
| `Template` | `import { Template } from 'staples-ui/dist/components/Template/Template'` | `node_modules/staples-ui/ai-component-docs/template.md` |
| `TextArea` | `import { TextArea } from 'staples-ui/dist/components/TextArea/TextArea'` | `node_modules/staples-ui/ai-component-docs/text-area.md` |
| `TextInput` | `import { TextInput } from 'staples-ui/dist/components/TextInput/TextInput'` | `node_modules/staples-ui/ai-component-docs/text-input.md` |
| `ThumbNailCarousel` | `import { ThumbNailCarousel } from 'staples-ui/dist/components/Carousel/ThumbNailCarousel'` | `node_modules/staples-ui/ai-component-docs/thumb-nail-carousel.md` |
| `Thumbnails` | `import { Thumbnails } from 'staples-ui/dist/components/Thumbnails/Thumbnails'` | `node_modules/staples-ui/ai-component-docs/thumbnails.md` |
| `Timer` | `import { Timer } from 'staples-ui/dist/components/Timer/Timer'` | `node_modules/staples-ui/ai-component-docs/timer.md` |
| `ToastBar` | `import { ToastBar } from 'staples-ui/dist/components/ToastBar/ToastBar'` | `node_modules/staples-ui/ai-component-docs/toast-bar.md` |
| `Toggle` | `import { Toggle } from 'staples-ui/dist/components/Toggle/Toggle'` | `node_modules/staples-ui/ai-component-docs/toggle.md` |
| `ToggleIcon` | `import { ToggleIcon } from 'staples-ui/dist/components/Icon/ToggleIcon'` | `node_modules/staples-ui/ai-component-docs/toggle-icon.md` |
| `Tooltip` | `import { Tooltip } from 'staples-ui/dist/components/Tooltip/Tooltip'` | `node_modules/staples-ui/ai-component-docs/tooltip.md` |
| `TricolorDroplet` | `import { TricolorDroplet } from 'staples-ui/dist/components/Droplet/TricolorDroplet'` | `node_modules/staples-ui/ai-component-docs/tricolor-droplet.md` |
| `UtilityGrid` | `import { UtilityGrid } from 'staples-ui/dist/components/Grid/UtilityGrid'` | `node_modules/staples-ui/ai-component-docs/utility-grid.md` |
| `VerticalCarousel` | `import { VerticalCarousel } from 'staples-ui/dist/components/Carousel/VerticalCarousel'` | `node_modules/staples-ui/ai-component-docs/vertical-carousel.md` |
| `VisualFilter` | `import { VisualFilter } from 'staples-ui/dist/components/VisualFilter/VisualFilter'` | `node_modules/staples-ui/ai-component-docs/visual-filter.md` |
