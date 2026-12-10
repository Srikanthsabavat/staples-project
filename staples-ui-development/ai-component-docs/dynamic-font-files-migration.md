# Dynamic Font Files Migration

Use this guide when updating Staples brand typography in application Sass. It
explains what must change, the two supported coding patterns, and how to choose
between them.

This guide applies to Staples brand text. Do not replace intentionally different
font families, such as a code font, an accessibility-specific face, or a third-party
brand font, without confirming their purpose.

## The required outcome

Every selector that uses the Staples brand font must get its font family from a
Staples UI mixin. Do not write the Motiva font stack directly in application Sass.

For example, this code hard-codes the brand font stack and needs to be migrated:

```scss
.promoTitle {
  font-family: Motiva, Helvetica, Arial, sans-serif;
  font-weight: 700;
}
```

The mixin keeps the brand family and its fallback stack under Staples UI's control.
If the design system later replaces Motiva with another font, applications using
the mixins can receive that change through a Staples UI update instead of requiring
each team to find and replace copied font names.

## Rule levels

| Level             | Guidance                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| Required          | Use a Staples UI font mixin instead of writing a Staples brand `font-family` value directly.                     |
| Supported         | Use either a face-specific mixin, or `font_base` with CSS weight and style.                                      |
| Avoid             | Do not combine a face-specific mixin with a numeric weight or style that tries to select the face a second time. |
| Context dependent | A project can use both supported patterns, provided each selector uses one clear font-selection pattern.         |

## Choose one pattern for each selector

The two patterns below are both valid. They can coexist in the same project or
stylesheet when their contexts differ. Within one selector, use one pattern unless
there is a documented and tested exception.

### Pattern A: face-specific mixin

Use a face-specific mixin when the selector always uses a known face, such as bold,
and nearby code follows the same convention.

```scss
.promoTitle {
  @include font_bold;
}
```

The mixin already selects a specific family, such as `Motiva-Bold`. Do not add a
numeric `font-weight` that asks the browser to select bold again:

```scss
// Avoid: the face-specific mixin already selects the bold face.
.promoTitle {
  @include font_bold;
  font-weight: 700;
}
```

The legacy face-specific families are registered separately and do not expose their
files as numeric weights of one base family. Adding `font-weight: 700` to
`font_bold` may look correct, but it asks the browser to resolve or synthesize a
weight within a family that is already bold. That extra instruction is unnecessary
and can produce inconsistent results between browsers or devices.

### Pattern B: base mixin with CSS weight and style

Use `font_base` with a numeric `font-weight` and, when needed, `font-style`
when the selector intentionally expresses typography through standard CSS
properties or nearby code already follows this base-family pattern.

```scss
.promoTitle {
  @include font_base;
  font-weight: 700;
}

.emphasizedMessage {
  @include font_base;
  font-style: italic;
  font-weight: 500;
}
```

This is the pattern that directly uses the dynamic font-file registry. The
`font_base` mixin supplies the base `Motiva` family, and the CSS weight and style
select the intended file.

Applying a numeric weight with `font_base` is expected; it is not the same as
applying one after `font_bold`, `font_medium`, or another named mixin.

## Equivalent implementations

| Intended style | Pattern A: face-specific mixin | Pattern B: base mixin                                       |
| -------------- | ------------------------------ | ----------------------------------------------------------- |
| Regular        | `@include font_base;`          | `@include font_base;`                                       |
| Regular italic | `@include font_italic;`        | `@include font_base; font-style: italic; font-weight: 400;` |
| Light          | `@include font_light;`         | `@include font_base; font-weight: 300;`                     |
| Medium         | `@include font_medium;`        | `@include font_base; font-weight: 500;`                     |
| Bold           | `@include font_bold;`          | `@include font_base; font-weight: 700;`                     |
| Extra bold     | `@include font_extra_bold;`    | `@include font_base; font-weight: 800;`                     |
| Black          | `@include font_black;`         | `@include font_base; font-weight: 900;`                     |

For an italic face not shown in the table, use the matching face-specific mixin or
add `font-style: italic` to the base-mixin pattern.

## How to choose during a migration

Start with the approved Figma comp and the selector's purpose, then review the
surrounding stylesheet and project conventions. This is not always a mechanical
one-for-one replacement.

Choose Pattern A when:

- the selector has a fixed, well-known visual role;
- surrounding selectors use named font mixins consistently; or
- the least-risk change is to replace only a raw brand font stack with the equivalent
  named mixin.

Choose Pattern B when:

- the selector's intended weight or style is already represented by CSS properties;
- the project or local stylesheet consistently uses `font_base` with CSS weight
  and style;
- a dynamic state, token, or variant changes the intended weight or style; or
- a reported issue suggests that the browser was synthesizing or interpolating a
  weight instead of loading the intended file.

If a contextual typography mixin already expresses the intended role, prefer it
over either low-level pattern. Do not copy a raw font-family value from Figma into
application Sass.

### Common starting points

| Existing code                                       | Likely migration                                                                 | What to confirm                                                                   |
| --------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Raw Motiva stack with a fixed weight                | Equivalent face-specific mixin, or `font_base` plus that weight                  | Which pattern the surrounding code uses and whether it matches the Figma comp     |
| Supported face-specific mixin by itself             | Usually no code change                                                           | The rendered result still matches the Figma comp                                  |
| `font_base` with a numeric weight or style          | Usually no code change                                                           | The numeric value represents the intended file                                    |
| Face-specific mixin plus numeric weight or style    | Remove the redundant property, or convert the selector fully to the base pattern | Whether the property is intentional and tested rather than accidental duplication |
| Weight or style changes by state, token, or variant | `font_base` with CSS weight and style                                            | Every state resolves to an available font file                                    |

## Migration workflow

1. Search the affected scope for brand `font-family` values written directly and for
   named-mixin plus numeric-weight combinations.
2. Preserve an existing supported named mixin unless there is a reason to move that
   selector to the base-mixin pattern.
3. Replace each hard-coded Staples brand font stack with the context-appropriate
   Pattern A or Pattern B.
4. Compare the enabled result with the approved Figma comp. A production
   before-and-after view can help diagnose the rollout effect, but it is not the
   approval reference.
5. Check the selectors involved in reported visual, wrapping, spacing, or weight
   issues. Make the smallest change that resolves the actual problem.

## Verification notes

The Dynamic Font Files browser helper is a client-side comparison mechanism. It
temporarily registers weighted and italic `@font-face` rules after a cookie-gated
reload. The production rollout will instead include those rules in the normal
font-face registry; consuming applications should not add logic for the cookie.

When the affected flow is sensitive to typography, consider the supported browsers
and devices selected by the team. Browser-synthesized or interpolated weights can
vary between environments. Font loading can also cause a brief cumulative layout
shift (CLS) while fallback text is replaced; existing font-loading performance work
should already mitigate that risk, so it is a verification point rather than an
expected regression.

For the rollout controls and detailed comparison guidance, see the Dynamic Font
Files Migration and Staples UI API pages in Storybook.
