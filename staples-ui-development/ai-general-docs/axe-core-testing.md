# Axe Core Testing

Use this guidance when adding or updating axe-core unit tests for components.

## Test Naming

Name the primary axe-core test consistently with the existing suite pattern:

```js
it('axe-core: ComponentName', async () => {
  // ...
})
```

If a component needs more than one semantic state, keep the prefix and describe the state:

```js
it('axe-core: Tooltip open with link content', async () => {
  // ...
})
```

Prefer clear state names over generic wording like `has no axe violations` so future searches can find all axe coverage.

Name accessibility interaction tests with the companion ADA functional prefix:

```js
it('ada-functional: supports Enter key activation', () => {
  // ...
})
```

Use `ada-functional:` for tests that verify keyboard behavior, focus management, ARIA attributes, roles, screen-reader relationships, or other accessibility behavior that axe-core cannot prove by itself. Keep ordinary rendering, variant, snapshot, styling, and callback tests under their normal names unless the assertion is specifically accessibility behavior.

## Test Scope

Use the global helper from `src/setupTests.js`:

```js
const results = await axeCore(container)
expect(results.violations).toHaveLength(0)
```

For ordinary components, run axe against the rendered component container or the component root.

For portal, overlay, or floating components, run axe against `document.body` when the semantic content is rendered outside the test container.

Disable axe rules only when the rule is not meaningful for isolated component rendering. For example, `region` can be disabled for component-fragment tests that are not rendered inside page landmarks:

```js
const results = await axeCore(document.body, {
  rules: {
    region: { enabled: false },
  },
})
```

Do not suppress component-owned violations such as missing accessible names, invalid ARIA relationships, incorrect roles, or broken `aria-describedby` / `aria-labelledby` references.

## ARIA and Visual State

When fixing ARIA placement, verify that visual state does not depend on an attribute that was moved or removed for accessibility.

If a decorative element previously used an ARIA attribute for styling, move the visual selector to a `data-*` attribute or component prop and keep the ARIA state on the semantic control only. Add a focused `style:` or `functional:` regression test that proves the semantic attribute and the visual-state selector still update together.

## Jira and Deferred Component Fixes

Use `PLATTEAM-4990` for axe-core unit test work unless the developer provides a more specific Jira ticket.

If an axe-core test exposes a violation that requires changing the underlying component, add the test as skipped with `xit` and keep the failing scenario visible for a future component fix. Do not change component behavior just to make an axe-core coverage pass unless the task explicitly includes that component fix.

## Storybook Flag

Storybook uses `parameters.staplesCustom.axeCore` to power internal accessibility coverage tracking. Do not explain this implementation detail in rendered story content; consumer-facing story copy should describe component behavior, usage, and accessibility expectations.

Component stories should read the value from `src/stories/adaComplianceStatusConfig.js` so Storybook metadata and the ADA compliance status page stay aligned.

Set the shared config value to covered only when the component has meaningful axe-core unit coverage:

```js
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'

parameters: {
  staplesCustom: {
    axeCore: adaComplianceAxeCoreStatus.button,
  },
}
```

Leave the shared config value queued when axe coverage is missing, incomplete, or only covers unrelated wrapper markup. Use the not-applicable value only when the component is not an ADA validation target.

## Scenario Coverage

Start with the default rendered state, then add semantic states that change roles, names, focus behavior, relationships, or rendered DOM.

Examples of states worth testing:

- closed and open overlays
- disabled and enabled form controls
- selected and unselected composite controls
- error and required form states
- empty and populated list/grid/table states
- content rendered through portals
- content with links or other focusable elements

Complex components may need more than one axe test. Tooltip and Popover are examples: closed trigger semantics, open floating content, linked content, and focus/blur behavior can each expose different accessibility issues.

## Accessibility Behavior

Axe tests complement interaction tests; they do not replace them.

When accessibility depends on keyboard behavior, also add focused interaction tests for:

- Tab order
- Enter and Space activation
- Escape dismissal
- focus restoration
- focus movement into and out of interactive overlay content
- screen-reader relationships such as `aria-describedby`

Use axe to verify static semantics after the component reaches the state under test, and use interaction tests to verify users can actually reach that state.
