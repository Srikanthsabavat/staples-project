# Styled Components Migration Philosophy

## Purpose

This document defines the rules and philosophy for migrating all styled-components usage out of the platform library.

The goal is not only to convert syntax. The goal is to move the library toward a simpler, more stable styling architecture based on static styles, design tokens, and predictable component APIs.

---

## Core Direction

Remove styled-components as the styling foundation.

Move toward:

- SCSS/CSS for component styles
- CSS variables for runtime design values and theming
- generated token outputs where possible
- React props controlling state and variants
- CSS owning visual implementation

Move away from:

- runtime-generated styles
- theme-object-dependent styling
- large amounts of style logic inside React
- inline styles as a styled-components replacement
- hardcoded values where tokens exist

---

## Main Principle

React should decide **what state or variant a component is in**.

CSS should decide **how that state or variant looks**.

Tokens should decide **what values are used**.

Example:

```jsx
<Button variant="primary" size="lg" />
```

Preferred output:

```jsx
<button
  className="button"
  data-variant="primary"
  data-size="lg"
/>
```

Preferred styling:

```scss
.button[data-variant='primary'] {
  background: var(--staples-color-primary);
}

.button[data-size='lg'] {
  height: var(--staples-button-height-lg);
}
```

---

## Do Not Recreate Styled Components with Inline Styles

Avoid migrating this:

```js
background: ${({ color }) => color};
padding: ${({ padding }) => padding};
```

into this:

```jsx
<div style={{ background: color, padding }} />
```

Inline styles should not become the default migration path.

Inline styles may only be used to pass dynamic CSS variables when a value truly cannot be represented by a stable class, data attribute, or token.

Acceptable:

```jsx
<div style={{ '--component-width': `${width}px` }} />
```

```scss
.component {
  width: var(--component-width);
}
```

Do not use React inline styles to inject raw CSS strings.

Avoid:

```jsx
<div style={customCSS ? { cssText: customCSS } : undefined} />
```

React's `style` prop expects a JavaScript object of individual CSS properties. A `cssText` object entry does not preserve the previous styled-components behavior, does not support nested selectors or media queries, and may silently fail.

---

## Handling Props That Affect Styles

### Finite Variants

If a prop has a known set of values, use a class or data attribute.

Examples:

```txt
variant="primary" | "secondary" | "tertiary"
size="sm" | "md" | "lg"
orientation="horizontal" | "vertical"
tone="info" | "warning" | "danger"
```

Preferred:

```jsx
<div
  className="component"
  data-variant={variant}
  data-size={size}
/>
```

### Boolean States

If a boolean represents meaningful visual state, use a data attribute or existing semantic attribute.

Examples:

```txt
isOpen
isSelected
isActive
isExpanded
disabled
readonly
invalid
```

Prefer semantic attributes where possible:

```jsx
<button disabled={disabled} />
```

```jsx
<div aria-expanded={isOpen} />
```

Use data attributes when CSS needs non-semantic state:

```jsx
<div data-state={isOpen ? 'open' : 'closed'} />
```

### Truly Dynamic Values

If a value is not a finite variant, pass it as a CSS variable.

Examples:

```txt
width={320}
maxHeight={400}
xOffset={12}
```

Preferred:

```jsx
<div style={{ '--component-max-height': `${maxHeight}px` }} />
```

```scss
.component {
  max-height: var(--component-max-height);
}
```

Preserve units carefully. If the old component accepted both strings and numbers, normalize numbers before assigning the CSS variable.

Preferred:

```jsx
const maxHeightValue = typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight

<div style={maxHeightValue ? { '--accordion-max-height': maxHeightValue } : undefined} />
```

Avoid blindly appending `px` to all values because that breaks callers that pass valid CSS strings such as `50vh`, `12rem`, `calc(100vh - 80px)`, or `auto`.

---

## Handling `customCSS`

Many existing components expose a `customCSS` prop that was interpolated directly into a styled-component. Preserve this public API unless the task explicitly removes it.

Do not convert `customCSS` to:

- `style={{ cssText: customCSS }}`
- a DOM attribute such as `customCSS="..."`
- a broad inline style object
- unsupported ad hoc string parsing

Preferred migration order:

1. Move the component's normal styling into static SCSS/CSS.
2. Represent finite visual props with classes or data attributes.
3. Represent true dynamic values with CSS variables.
4. If `customCSS` must remain, isolate it behind a narrowly scoped mechanism that keeps the old string behavior working without leaking props to the DOM.

Preferred scoped fallback when preserving the legacy string API:

```jsx
const customClassName = useScopedCustomCSS('component', customCSS)

return (
  <div className={['component', customClassName].filter(Boolean).join(' ')} />
)
```

The shared utility should:

- create stable scoped class names
- scope plain declarations to the generated class
- support common styled-components escape-hatch syntax such as `&:hover`
- preserve media query blocks
- inject CSS into a managed client-side stylesheet such as `sui-custom-css`
- clean up CSS when the component unmounts
- avoid touching `document` during SSR

Use this fallback sparingly. It is a compatibility bridge for legacy APIs, not the preferred styling architecture for new behavior.

When `customCSS` is preserved, add or update at least one focused test that verifies:

- the base class still renders
- `customCSS` is not passed through as a DOM attribute
- the managed stylesheet is emitted only when `customCSS` is provided
- pseudo selectors and media queries are preserved if the component has supported them historically
- cleanup removes stale CSS on unmount

If the old `customCSS` examples rely on nested selectors, pseudo selectors, or media queries, verify those examples manually. Consider adding or reusing a shared helper rather than inventing a slightly different customCSS strategy per component.

---

## Avoid DOM Attribute Pollution

Do not put every styling prop into the DOM.

Good:

```jsx
<div
  className="component"
  data-variant="primary"
  data-size="md"
  data-state="open"
/>
```

Avoid:

```jsx
<div
  data-padding="16"
  data-margin="8"
  data-color="blue"
  data-border-radius="4"
  data-font-weight="700"
/>
```

Only expose state that CSS needs to select against.

---

## Token Rules

Use tokens wherever a token exists.

Preferred:

```scss
color: var(--staples-color-primary);
```

Avoid:

```scss
color: #086DD2;
```

SCSS variables may be used as authoring conveniences, but they should not be the long-term runtime theming mechanism.

Preferred migration alias:

```scss
$color-primary: var(--staples-color-primary);
```

Avoid long-term design tokens like:

```scss
$color-primary: #086DD2;
```

---

## CSS Variables Are the Runtime Styling Contract

CSS variables should be used for values that may need to support:

- theming
- branding
- runtime overrides
- future tokenization
- app-level customization

Example:

```scss
.component {
  color: var(--staples-color-text-primary);
  background: var(--staples-color-surface-primary);
}
```

---

## SCSS Variables Are Compile-Time Tools

SCSS variables are acceptable for:

- breakpoints
- mixins
- functions
- temporary migration aliases
- compile-time constants
- non-themeable implementation details

SCSS variables should not be used as the source of truth for runtime theme values.

---

## Theme Migration Philosophy

The current ThemeProvider may exist mainly to support styled-components theme access.

Old model:

```txt
ThemeProvider
→ JS theme object
→ styled-components
→ runtime-generated styles
```

Preferred model:

```txt
ThemeProvider
→ class or data attribute
→ CSS variable scope
→ static CSS
```

Example:

```html
<div data-staples-theme="default">
```

```scss
[data-staples-theme='default'] {
  --staples-color-primary: #086DD2;
}
```

Components should consume the CSS variable:

```scss
.component {
  color: var(--staples-color-primary);
}
```

---

## Responsive Styling During Migration

Prefer CSS media queries for purely visual responsive changes.

Good candidates for SCSS media queries:

- padding changes
- font-size changes
- icon sizing
- layout width changes

Keep JavaScript breakpoint state only when component behavior depends on it, such as conditional rendering, measurement, focus behavior, analytics, or callback behavior.

Do not remove an existing breakpoint hook until you verify it is only driving visual styling. If it is only visual, moving that logic into SCSS is usually better because it reduces runtime styling work and rerenders.

---

## Import Rules

Files that emit CSS should not be imported repeatedly through shared SCSS partials.

Safe to import repeatedly:

```txt
tokens.scss
mixins.scss
functions.scss
breakpoints.scss
```

Only if they do not emit CSS.

Import emitted CSS once at the app or library style entry.

Avoid:

```scss
@import 'styles.css';
@import 'theme.css';
```

inside many component SCSS files.

---

## Guarded Migration Rollouts

For higher-risk migrations, it is acceptable to temporarily keep both the old styled-components implementation and the new SCSS implementation behind a small runtime switch. This should be treated as rollout scaffolding, not a permanent architecture.

When using a guarded rollout:

- Keep the existing styled-components return path as close to the original code as possible.
- Add the migrated implementation as the conditional branch instead of rewriting both paths around a new abstraction.
- Do not pass new props into the styled-components fallback path unless the old implementation already passed them.
- Use CSS Modules through `styles.name` for the migrated path when local class ownership matters.
- Prefer a single `.module.scss` file for local component styles; do not keep a duplicate plain `.scss` file unless it is intentionally imported by a documented global style entry.
- Include `data-sui` in both guarded paths so consumers can identify Staples UI output without adding marker-only classes.
- Keep cookie or default-switch helpers small and centralized so the default can be flipped before final publish if bugs remain.
- Add focused tests for both the migrated default path and the styled-components fallback path.
- Remove the fallback switch and old styled-components file once the migration is validated.

Example shape:

```jsx
if (useMigratedStyles) {
  return (
    <div
      className={styles.component}
      data-sui
    />
  )
}

return (
  <StyledComponent
    customCSS={customCSS}
    data-sui
  />
)
```

Avoid introducing new wrapper components, prop bags, or shared render helpers only to support the temporary dual path. Those abstractions usually increase the diff and make final cleanup harder.

---

## Migration Priority

Migrate in this order:

1. Components that use styled-components but do not use theme.
2. Components with simple prop-based styles.
3. Components with complex prop-based variants.
4. Components that depend on ThemeProvider/theme object.
5. Global styles and provider-level styling.
6. Remove styled-components dependency after no runtime usage remains.

---

## Migration Checklist

For each styled-components migration:

- Preserve the public component API unless explicitly changing it.
- Preserve existing behavior.
- Preserve existing accessibility behavior.
- Preserve existing className passthrough behavior if present.
- Preserve refs and DOM structure unless a change is intentional.
- Avoid broad component rewrites when the task is a styling migration.
- Move visual styles into SCSS/CSS.
- Replace finite styling props with classes or data attributes.
- Replace dynamic values with CSS variables.
- Replace theme object values with CSS variables where possible.
- Preserve legacy `customCSS` behavior through a tested scoped compatibility path, or document and approve its removal.
- Avoid hardcoded values when tokens exist.
- Avoid importing emitted CSS inside reusable SCSS files.
- Update tests only when output structure intentionally changes.
- Verify Storybook examples still render correctly.
- Verify SSR/build behavior.
- Update `src/release-notes/versionData/staged.js` or the relevant release file with the migration summary and Jira ticket. Use separate component-specific release-note entries for each migrated component, even when multiple components are migrated under the same Jira ticket.
- Do not summarize migrated components under `components.library.id`; reserve library entries for shared utilities or framework-level styling support.
- Use `stagedVersionData` when the publish release is not known or the latest release object is already final.

---

## Anti-Patterns

Do not replace styled-components with broad inline styles.

Do not use `style={{ cssText: customCSS }}` as a customCSS migration.

Do not put every prop into the DOM.

Do not hardcode token values when a token exists.

Do not use SCSS variables as the long-term theming system.

Do not import emitted CSS from files used by many components.

Do not remove styling behavior just because it appears unused.

Do not simplify conditional style logic unless the behavior is intentionally changing.

---

## Final Goal

The final architecture should make styling:

- easier to inspect
- easier to theme
- easier to test
- easier to consume
- less dependent on runtime JavaScript
- safer for SSR
- aligned with tokenization
- stable across consuming applications
