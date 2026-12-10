# PLATTEAM-4832: icon migration catch-up

## Goal

Remove application reliance on the registry-backed, name-based `Icon`,
`DoubleIcon`, and `Logo` APIs. Consumers should load only the SVG modules they
render by importing direct modules from `staples-ui/dist/icons`.

The legacy APIs remain temporarily for backwards compatibility, but are
deprecated. Do not add new registry-backed usages.

## Existing foundation

- Direct icon modules are generated in `src/icons/`; oversize logo modules live
  in `src/icons/logos/`.
- `createIcon`, `StaticIcon`, `createLogo`, and `StaticLogo` provide the shared
  rendering implementation for direct modules.
- `StackIcons` replaces the custom-child DoubleIcon scenario, where callers layer
  their own direct icon children.
- `src/icons/migration-map.json`, the Storybook migration catalog, and
  `ai-component-docs/icon-import-migration.md` document name-to-module mapping
  and aliases.
- `Icon`, `DoubleIcon`, and `Logo` continue to load the registries and are
  deprecated compatibility APIs.

## Component API migration pattern

Some public components currently receive a legacy icon name and then render
`Icon` internally. Migrate those APIs incrementally:

1. Add an `icon` prop that accepts a direct icon component (`PropTypes.elementType`).
2. Render `icon` when provided, passing through the same visual props such as
   `size` and `color`.
3. Keep the existing name-based prop as a fallback and mark it with JSDoc
   `@deprecated` so IDEs flag new usage.
4. Give `icon` precedence when both props are provided.
5. Update the Storybook base example, AI component documentation, and focused
   tests for direct rendering, precedence, and legacy compatibility.

Use `PropTypes.node` instead when the API must accept caller-owned JSX rather
than a component that the library configures.

## Work completed in this follow-up

### CircleIcon

- Added `icon={SomeIcon}` for direct icon-module components.
- Preserved `name` as a backwards-compatible fallback.
- Marked `name` deprecated in component source and docs.
- Updated the default Storybook example to use `InkDropsIcon` directly.
- Added direct-icon and precedence tests.
- Validated with `npm run test:fast -- CircleIcon` (20 tests passing).

## Completed component migration APIs

These alternatives are implemented. Legacy inputs remain available as fallbacks.

| Component/API | Legacy input | Direct API |
| --- | --- | --- |
| `VisualFilter.Item` | `iconName` | `icon` component plus `iconName` fallback |
| `Quantity` pricing messages | `pricingGroup[].icon` string, `iconSize`, `iconColor` | Rendered direct element in `icon`; configure its size and color directly |
| `Selector` icon variant | `options[].value` string | Explicit icon component field on each option |
| Delivery `Dropdown` / `SingleDatePicker` / `DeliveryButton` | `deliveryIcon` | `icon` component plus `deliveryIcon` fallback |
| `Filter` | `titleIconProps` | Rendered `titleIcon` element plus legacy fallback |
| `ProductHighlight` | `name`, `color`, `size` | Rendered `icon` element plus legacy fallbacks |
| `QuantityBadge` | `name`, `iconColor`, `animation`, `stopAnimation` | Rendered `icon` element plus legacy fallbacks |
| `ToggleIcon` | `name`, `icons`, `colors`, `size` | Two rendered direct children; preserve `namedStates` and callback values |

## Pre-publish audit

- Compared all legacy registry definitions, names, categories, and counts against
  the commit preceding the redesign: unchanged.
- Added the direct `icons/number` alternative for the text-based numeric icon.
- Fixed direct stroke theming, disabled SVG styling, ToggleIcon child sizing,
  numeric-named Button icon placement, and logo fallback colors without a theme.
- Corrected DoubleIcon Storybook metadata so generated StackIcons docs are not
  marked deprecated. Generated examples retain direct icon imports, and JSDoc
  deprecations no longer hide prop types.
- Removed the stale `icon-stack.md` document for the nonexistent IconStack API;
  the public API is StackIcons.
- Direct icon modules and StackIcons are registry-free. Wrappers with arbitrary
  legacy-name fallbacks still statically import Icon; rendering a direct icon in
  those wrappers does not guarantee removal of the registry from the bundle.

## Release-note rule

Create a separate staged release-note entry for each component whose public API
changes materially, such as `CircleIcon` gaining the `icon` prop. Do not create
component release-note entries for mechanical internal swaps from `<Icon>` to a
direct imported icon when the public API and behavior do not change.

## Guardrails

- Do not create an icon barrel or dynamically import an entire icon directory.
- Do not remove legacy props until a separately approved breaking-change phase.
- Preserve `size`, color, animation, title, `aria-*`, and existing fallback
  behavior.
- Keep generated icon modules and registries generated; do not hand-edit them.
- Test each changed component with its focused suite and update public docs.
