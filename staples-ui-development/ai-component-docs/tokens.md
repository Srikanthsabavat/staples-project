# UXE Token Guide

Use these generated design tokens instead of hard-coded visual values. This inventory comes from the canonical token JSON; generated source-file paths are intentionally omitted.

## Imports

### JavaScript

```js
import { tokens } from 'staples-ui/dist/styles/tokens/tokens'
```

### SCSS

```scss
@import 'staples-ui/dist/styles/tokens/tokens';
```

### CSS custom properties

Load definitions once from the application entry point:

```js
import 'staples-ui/dist/styles/tokens/tokens.css'
```

Then use a documented property with `var(...)`.

## Rules

- Prefer semantic tokens such as text, background, icon, and border tokens over palette tokens.
- Choose contextual tokens first when the token describes the role in the UI. For example, use `tokens.color_text_danger` for error text, `tokens.background_brand` for a primary brand surface, or `tokens.elevation_footer` for a sticky footer shadow. Use base tokens such as `tokens.color_red_600` or `tokens.font_size_03` only when no contextual token matches the intent.
- Do not invent token names.
- JavaScript and SCSS token values resolve to raw token values for runtime compatibility. Load the CSS custom-property file when styling plain CSS with `var(--sui-...)`.

## Object-style tokens

Some contextual tokens represent a group of CSS declarations instead of a single property. Typography style tokens such as `tokens.title_bold_05` are JavaScript objects whose values are resolved token values.

Spread object-style tokens into CSS-in-JS styles:

```js
import { tokens } from 'staples-ui/dist/styles/tokens/tokens'

const titleStyles = {
  ...tokens.title_bold_05,
  color: tokens.color_text_primary,
}
```

For styled-components, return the object from the interpolation:

```js
import styled from 'styled-components'
import { tokens } from 'staples-ui/dist/styles/tokens/tokens'

const Title = styled.h2`
  ${() => tokens.title_bold_05}
  color: ${tokens.color_text_primary};
`
```

In SCSS, object-style tokens are Sass maps. Spread the map into declarations by iterating over each property/value pair:

```scss
@import 'staples-ui/dist/styles/tokens/tokens';

.title {
  @each $property, $value in $title_bold_05 {
    #{$property}: $value;
  }

  color: $color_text_primary;
}
```

## Typography styles

Typography style tokens are JavaScript objects. Their SCSS and CSS properties use the style name plus the property name.

| JavaScript style | Available properties | CSS custom-property pattern |
|---|---|---|
| `tokens.title_bold_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-01-<property>` |
| `tokens.title_bold_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-02-<property>` |
| `tokens.title_bold_03` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-03-<property>` |
| `tokens.title_bold_04` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-04-<property>` |
| `tokens.title_bold_05` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-05-<property>` |
| `tokens.title_bold_06` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-06-<property>` |
| `tokens.title_bold_07` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-07-<property>` |
| `tokens.title_bold_08` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-08-<property>` |
| `tokens.title_bold_09` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-09-<property>` |
| `tokens.title_bold_10` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-bold-10-<property>` |
| `tokens.title_medium_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-01-<property>` |
| `tokens.title_medium_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-02-<property>` |
| `tokens.title_medium_03` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-03-<property>` |
| `tokens.title_medium_04` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-04-<property>` |
| `tokens.title_medium_05` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-05-<property>` |
| `tokens.title_medium_06` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-06-<property>` |
| `tokens.title_medium_07` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-07-<property>` |
| `tokens.title_medium_08` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-08-<property>` |
| `tokens.title_medium_09` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-09-<property>` |
| `tokens.title_medium_10` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-title-medium-10-<property>` |
| `tokens.body_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-01-<property>` |
| `tokens.body_01_light` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-01-light-<property>` |
| `tokens.body_compact_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-compact-01-<property>` |
| `tokens.body_compact_light_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-compact-light-01-<property>` |
| `tokens.body_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-02-<property>` |
| `tokens.body_light_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-light-02-<property>` |
| `tokens.body_compact_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-compact-02-<property>` |
| `tokens.body_compact_light_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-body-compact-light-02-<property>` |
| `tokens.detail_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-detail-02-<property>` |
| `tokens.price_tag_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-price-tag-01-<property>` |
| `tokens.price_tag_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` | `--sui-price-tag-02-<property>` |
| `tokens.sale_price_tag_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-decoration` | `--sui-sale-price-tag-01-<property>` |
| `tokens.sale_price_tag_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-decoration` | `--sui-sale-price-tag-02-<property>` |
| `tokens.link_01` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-decoration` | `--sui-link-01-<property>` |
| `tokens.link_02` | `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-decoration` | `--sui-link-02-<property>` |

## colors

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.color_border_accent_blue` | `$color_border_accent_blue` | `--sui-color-border-accent-blue` | `#0058D8` |
| `tokens.color_border_accent_green` | `$color_border_accent_green` | `--sui-color-border-accent-green` | `#048103` |
| `tokens.color_border_accent_orange` | `$color_border_accent_orange` | `--sui-color-border-accent-orange` | `#C74D00` |
| `tokens.color_border_accent_pink` | `$color_border_accent_pink` | `--sui-color-border-accent-pink` | `#912170` |
| `tokens.color_border_accent_yellow` | `$color_border_accent_yellow` | `--sui-color-border-accent-yellow` | `#F5BE2F` |
| `tokens.color_border_bold` | `$color_border_bold` | `--sui-color-border-bold` | `#969696` |
| `tokens.color_border_boldest` | `$color_border_boldest` | `--sui-color-border-boldest` | `#4D4D4F` |
| `tokens.color_border_brand` | `$color_border_brand` | `--sui-color-border-brand` | `#E42A11` |
| `tokens.color_border_brand_active` | `$color_border_brand_active` | `--sui-color-border-brand-active` | `#850A10` |
| `tokens.color_border_danger` | `$color_border_danger` | `--sui-color-border-danger` | `#B60609` |
| `tokens.color_border_disabled` | `$color_border_disabled` | `--sui-color-border-disabled` | `rgba(0, 0, 0, .15)` |
| `tokens.color_border_EasyRewardsPlus` | `$color_border_EasyRewardsPlus` | `--sui-color-border-easy-rewards-plus` | `#007A78` |
| `tokens.color_border_focus` | `$color_border_focus` | `--sui-color-border-focus` | `#000000` |
| `tokens.color_border_info` | `$color_border_info` | `--sui-color-border-info` | `#086DD2` |
| `tokens.color_border_inverse` | `$color_border_inverse` | `--sui-color-border-inverse` | `#FFFFFF` |
| `tokens.color_border_primary` | `$color_border_primary` | `--sui-color-border-primary` | `#DDDDDD` |
| `tokens.color_border_selected` | `$color_border_selected` | `--sui-color-border-selected` | `#086DD2` |
| `tokens.color_border_subtle` | `$color_border_subtle` | `--sui-color-border-subtle` | `#F3F3F3` |
| `tokens.color_border_success` | `$color_border_success` | `--sui-color-border-success` | `#048103` |
| `tokens.color_border_warning` | `$color_border_warning` | `--sui-color-border-warning` | `#C74D00` |
| `tokens.color_icon_brand` | `$color_icon_brand` | `--sui-color-icon-brand` | `#E42A11` |
| `tokens.color_icon_disabled` | `$color_icon_disabled` | `--sui-color-icon-disabled` | `rgba(0, 0, 0, .15)` |
| `tokens.color_icon_EasyRewardsPlus` | `$color_icon_EasyRewardsPlus` | `--sui-color-icon-easy-rewards-plus` | `#3DD6C6` |
| `tokens.color_icon_inverse` | `$color_icon_inverse` | `--sui-color-icon-inverse` | `#FFFFFF` |
| `tokens.color_icon_primary` | `$color_icon_primary` | `--sui-color-icon-primary` | `#000000` |
| `tokens.color_icon_subtle` | `$color_icon_subtle` | `--sui-color-icon-subtle` | `#4D4D4F` |
| `tokens.color_icon_subtlest` | `$color_icon_subtlest` | `--sui-color-icon-subtlest` | `#757575` |
| `tokens.ink_black` | `$ink_black` | `--sui-ink-black` | `#000000` |
| `tokens.ink_blue` | `$ink_blue` | `--sui-ink-blue` | `#086dd2` |
| `tokens.ink_cyan` | `$ink_cyan` | `--sui-ink-cyan` | `#00aff3` |
| `tokens.ink_gray` | `$ink_gray` | `--sui-ink-gray` | `#969697` |
| `tokens.ink_green` | `$ink_green` | `--sui-ink-green` | `#4cbf2f` |
| `tokens.ink_light_black` | `$ink_light_black` | `--sui-ink-light-black` | `#686666` |
| `tokens.ink_light_cyan` | `$ink_light_cyan` | `--sui-ink-light-cyan` | `#7cd8fc` |
| `tokens.ink_light_gray` | `$ink_light_gray` | `--sui-ink-light-gray` | `#dddddd` |
| `tokens.ink_light_magenta` | `$ink_light_magenta` | `--sui-ink-light-magenta` | `#ff9dd0` |
| `tokens.ink_light_yellow` | `$ink_light_yellow` | `--sui-ink-light-yellow` | `#ffdf86` |
| `tokens.ink_magenta` | `$ink_magenta` | `--sui-ink-magenta` | `#ed3596` |
| `tokens.ink_orange` | `$ink_orange` | `--sui-ink-orange` | `#f47f20` |
| `tokens.ink_red` | `$ink_red` | `--sui-ink-red` | `#f60015` |
| `tokens.ink_violet` | `$ink_violet` | `--sui-ink-violet` | `#ac7ad8` |
| `tokens.ink_yellow` | `$ink_yellow` | `--sui-ink-yellow` | `#ffbe43` |

## colors / background Tokens

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.background_accent_blue` | `$background_accent_blue` | `--sui-background-accent-blue` | `#0058D8` |
| `tokens.background_accent_green` | `$background_accent_green` | `--sui-background-accent-green` | `#048103` |
| `tokens.background_accent_orange` | `$background_accent_orange` | `--sui-background-accent-orange` | `#C74D00` |
| `tokens.background_accent_pink` | `$background_accent_pink` | `--sui-background-accent-pink` | `#912170` |
| `tokens.background_accent_yellow` | `$background_accent_yellow` | `--sui-background-accent-yellow` | `#F5BE2F` |
| `tokens.background_bold` | `$background_bold` | `--sui-background-bold` | `#BCBCBC` |
| `tokens.background_boldest` | `$background_boldest` | `--sui-background-boldest` | `#4D4D4F` |
| `tokens.background_brand` | `$background_brand` | `--sui-background-brand` | `#E42A11` |
| `tokens.background_brand_active` | `$background_brand_active` | `--sui-background-brand-active` | `#850A10` |
| `tokens.background_brand_hover` | `$background_brand_hover` | `--sui-background-brand-hover` | `#F26754` |
| `tokens.background_danger` | `$background_danger` | `--sui-background-danger` | `#FFF4F2` |
| `tokens.background_disabled` | `$background_disabled` | `--sui-background-disabled` | `rgba(0, 0, 0, .15)` |
| `tokens.background_EasyRewardsPlus` | `$background_EasyRewardsPlus` | `--sui-background-easy-rewards-plus` | `#ECFBF9` |
| `tokens.background_info` | `$background_info` | `--sui-background-info` | `#E9F0FD` |
| `tokens.background_other` | `$background_other` | `--sui-background-other` | `#FFEDFA` |
| `tokens.background_overlay` | `$background_overlay` | `--sui-background-overlay` | `rgba(0, 0, 0, .47)` |
| `tokens.background_premium` | `$background_premium` | `--sui-background-premium` | `#2A78C6` |
| `tokens.background_premium_active` | `$background_premium_active` | `--sui-background-premium-active` | `#086DD2` |
| `tokens.background_premium_hover` | `$background_premium_hover` | `--sui-background-premium-hover` | `#0056AC` |
| `tokens.background_primary` | `$background_primary` | `--sui-background-primary` | `#FFFFFF` |
| `tokens.background_primary_active` | `$background_primary_active` | `--sui-background-primary-active` | `#BCBCBC` |
| `tokens.background_primary_hover` | `$background_primary_hover` | `--sui-background-primary-hover` | `#F3F3F3` |
| `tokens.background_secondary` | `$background_secondary` | `--sui-background-secondary` | `#F3F3F3` |
| `tokens.background_secondary_active` | `$background_secondary_active` | `--sui-background-secondary-active` | `#E9F0FD` |
| `tokens.background_secondary_hover` | `$background_secondary_hover` | `--sui-background-secondary-hover` | `#DDDDDD` |
| `tokens.background_subtle` | `$background_subtle` | `--sui-background-subtle` | `#F3F3F3` |
| `tokens.background_subtle_business` | `$background_subtle_business` | `--sui-background-subtle-business` | `#FAEFE5` |
| `tokens.background_success` | `$background_success` | `--sui-background-success` | `#E6F2E6` |
| `tokens.background_warning` | `$background_warning` | `--sui-background-warning` | `#FBF4DA` |

## colors / base Tokens

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.color_black` | `$color_black` | `--sui-color-black` | `#000000` |
| `tokens.color_blue_100` | `$color_blue_100` | `--sui-color-blue-100` | `#ECF4FD` |
| `tokens.color_blue_200` | `$color_blue_200` | `--sui-color-blue-200` | `#A9CFF5` |
| `tokens.color_blue_300` | `$color_blue_300` | `--sui-color-blue-300` | `#529EEB` |
| `tokens.color_blue_400` | `$color_blue_400` | `--sui-color-blue-400` | `#2A78C6` |
| `tokens.color_blue_500` | `$color_blue_500` | `--sui-color-blue-500` | `#086DD2` |
| `tokens.color_blue_600` | `$color_blue_600` | `--sui-color-blue-600` | `#0058D8` |
| `tokens.color_blue_700` | `$color_blue_700` | `--sui-color-blue-700` | `#0056AC` |
| `tokens.color_blue_800` | `$color_blue_800` | `--sui-color-blue-800` | `#173A70` |
| `tokens.color_blue_900` | `$color_blue_900` | `--sui-color-blue-900` | `#192643` |
| `tokens.color_earth_100` | `$color_earth_100` | `--sui-color-earth-100` | `#FFF2F2` |
| `tokens.color_earth_200` | `$color_earth_200` | `--sui-color-earth-200` | `#DFCACA` |
| `tokens.color_earth_300` | `$color_earth_300` | `--sui-color-earth-300` | `#BDA1A1` |
| `tokens.color_earth_400` | `$color_earth_400` | `--sui-color-earth-400` | `#A58080` |
| `tokens.color_earth_500` | `$color_earth_500` | `--sui-color-earth-500` | `#784E4E` |
| `tokens.color_earth_600` | `$color_earth_600` | `--sui-color-earth-600` | `#5f4040` |
| `tokens.color_earth_700` | `$color_earth_700` | `--sui-color-earth-700` | `#483131` |
| `tokens.color_earth_800` | `$color_earth_800` | `--sui-color-earth-800` | `#312322` |
| `tokens.color_earth_900` | `$color_earth_900` | `--sui-color-earth-900` | `#201717` |
| `tokens.color_gray_100` | `$color_gray_100` | `--sui-color-gray-100` | `#F3F3F3` |
| `tokens.color_gray_200` | `$color_gray_200` | `--sui-color-gray-200` | `#DDDDDD` |
| `tokens.color_gray_300` | `$color_gray_300` | `--sui-color-gray-300` | `#BCBCBC` |
| `tokens.color_gray_400` | `$color_gray_400` | `--sui-color-gray-400` | `#969696` |
| `tokens.color_gray_500` | `$color_gray_500` | `--sui-color-gray-500` | `#757575` |
| `tokens.color_gray_600` | `$color_gray_600` | `--sui-color-gray-600` | `#4D4D4F` |
| `tokens.color_gray_700` | `$color_gray_700` | `--sui-color-gray-700` | `#3D3D3E` |
| `tokens.color_gray_800` | `$color_gray_800` | `--sui-color-gray-800` | `#29292A` |
| `tokens.color_gray_900` | `$color_gray_900` | `--sui-color-gray-900` | `#151515` |
| `tokens.color_green_100` | `$color_green_100` | `--sui-color-green-100` | `#E6F2E6` |
| `tokens.color_green_200` | `$color_green_200` | `--sui-color-green-200` | `#C0DFC0` |
| `tokens.color_green_300` | `$color_green_300` | `--sui-color-green-300` | `#8EC68E` |
| `tokens.color_green_400` | `$color_green_400` | `--sui-color-green-400` | `#5CAD5B` |
| `tokens.color_green_500` | `$color_green_500` | `--sui-color-green-500` | `#2A9429` |
| `tokens.color_green_600` | `$color_green_600` | `--sui-color-green-600` | `#048103` |
| `tokens.color_green_700` | `$color_green_700` | `--sui-color-green-700` | `#036102` |
| `tokens.color_green_800` | `$color_green_800` | `--sui-color-green-800` | `#023A01` |
| `tokens.color_green_900` | `$color_green_900` | `--sui-color-green-900` | `#012001` |
| `tokens.color_navy_100` | `$color_navy_100` | `--sui-color-navy-100` | `#E9F0FD` |
| `tokens.color_navy_200` | `$color_navy_200` | `--sui-color-navy-200` | `#C1D3F4` |
| `tokens.color_navy_300` | `$color_navy_300` | `--sui-color-navy-300` | `#9AB2E1` |
| `tokens.color_navy_400` | `$color_navy_400` | `--sui-color-navy-400` | `#6F8DC8` |
| `tokens.color_navy_500` | `$color_navy_500` | `--sui-color-navy-500` | `#5C75AD` |
| `tokens.color_navy_600` | `$color_navy_600` | `--sui-color-navy-600` | `#486190` |
| `tokens.color_navy_700` | `$color_navy_700` | `--sui-color-navy-700` | `#374869` |
| `tokens.color_navy_800` | `$color_navy_800` | `--sui-color-navy-800` | `#273146` |
| `tokens.color_navy_900` | `$color_navy_900` | `--sui-color-navy-900` | `#181C25` |
| `tokens.color_orange_100` | `$color_orange_100` | `--sui-color-orange-100` | `#FFECE0` |
| `tokens.color_orange_200` | `$color_orange_200` | `--sui-color-orange-200` | `#FFB78A` |
| `tokens.color_orange_300` | `$color_orange_300` | `--sui-color-orange-300` | `#FF9450` |
| `tokens.color_orange_400` | `$color_orange_400` | `--sui-color-orange-400` | `#F07120` |
| `tokens.color_orange_500` | `$color_orange_500` | `--sui-color-orange-500` | `#C74D00` |
| `tokens.color_orange_600` | `$color_orange_600` | `--sui-color-orange-600` | `#A54107` |
| `tokens.color_orange_700` | `$color_orange_700` | `--sui-color-orange-700` | `#85360B` |
| `tokens.color_orange_800` | `$color_orange_800` | `--sui-color-orange-800` | `#662C0C` |
| `tokens.color_orange_900` | `$color_orange_900` | `--sui-color-orange-900` | `#48210B` |
| `tokens.color_pink_100` | `$color_pink_100` | `--sui-color-pink-100` | `#FFEDFA` |
| `tokens.color_pink_200` | `$color_pink_200` | `--sui-color-pink-200` | `#FFC6EF` |
| `tokens.color_pink_300` | `$color_pink_300` | `--sui-color-pink-300` | `#F9A6E1` |
| `tokens.color_pink_400` | `$color_pink_400` | `--sui-color-pink-400` | `#DE7BC2` |
| `tokens.color_pink_500` | `$color_pink_500` | `--sui-color-pink-500` | `#D44EA8` |
| `tokens.color_pink_600` | `$color_pink_600` | `--sui-color-pink-600` | `#BB3394` |
| `tokens.color_pink_700` | `$color_pink_700` | `--sui-color-pink-700` | `#912170` |
| `tokens.color_pink_800` | `$color_pink_800` | `--sui-color-pink-800` | `#601A4A` |
| `tokens.color_pink_900` | `$color_pink_900` | `--sui-color-pink-900` | `#3D152F` |
| `tokens.color_red_100` | `$color_red_100` | `--sui-color-red-100` | `#FFF4F2` |
| `tokens.color_red_200` | `$color_red_200` | `--sui-color-red-200` | `#F8CAC3` |
| `tokens.color_red_300` | `$color_red_300` | `--sui-color-red-300` | `#F7A297` |
| `tokens.color_red_400` | `$color_red_400` | `--sui-color-red-400` | `#F26754` |
| `tokens.color_red_500` | `$color_red_500` | `--sui-color-red-500` | `#E42A11` |
| `tokens.color_red_600` | `$color_red_600` | `--sui-color-red-600` | `#B60609` |
| `tokens.color_red_700` | `$color_red_700` | `--sui-color-red-700` | `#850A10` |
| `tokens.color_red_800` | `$color_red_800` | `--sui-color-red-800` | `#54040E` |
| `tokens.color_red_900` | `$color_red_900` | `--sui-color-red-900` | `#39000B` |
| `tokens.color_t_black_100` | `$color_t_black_100` | `--sui-color-t-black-100` | `rgba(0, 0, 0, .02)` |
| `tokens.color_t_black_200` | `$color_t_black_200` | `--sui-color-t-black-200` | `rgba(0, 0, 0, .04)` |
| `tokens.color_t_black_300` | `$color_t_black_300` | `--sui-color-t-black-300` | `rgba(0, 0, 0, .09)` |
| `tokens.color_t_black_400` | `$color_t_black_400` | `--sui-color-t-black-400` | `rgba(0, 0, 0, .15)` |
| `tokens.color_t_black_500` | `$color_t_black_500` | `--sui-color-t-black-500` | `rgba(0, 0, 0, .23)` |
| `tokens.color_t_black_600` | `$color_t_black_600` | `--sui-color-t-black-600` | `rgba(0, 0, 0, .33)` |
| `tokens.color_t_black_700` | `$color_t_black_700` | `--sui-color-t-black-700` | `rgba(0, 0, 0, .47)` |
| `tokens.color_t_black_800` | `$color_t_black_800` | `--sui-color-t-black-800` | `rgba(0, 0, 0, .63)` |
| `tokens.color_t_black_900` | `$color_t_black_900` | `--sui-color-t-black-900` | `rgba(0, 0, 0, .81)` |
| `tokens.color_t_white_100` | `$color_t_white_100` | `--sui-color-t-white-100` | `rgba(255, 255, 255, .19)` |
| `tokens.color_t_white_200` | `$color_t_white_200` | `--sui-color-t-white-200` | `rgba(255, 255, 255, .37)` |
| `tokens.color_t_white_300` | `$color_t_white_300` | `--sui-color-t-white-300` | `rgba(255, 255, 255, .53)` |
| `tokens.color_t_white_400` | `$color_t_white_400` | `--sui-color-t-white-400` | `rgba(255, 255, 255, .67)` |
| `tokens.color_t_white_500` | `$color_t_white_500` | `--sui-color-t-white-500` | `rgba(255, 255, 255, .77)` |
| `tokens.color_t_white_600` | `$color_t_white_600` | `--sui-color-t-white-600` | `rgba(255, 255, 255, .85)` |
| `tokens.color_t_white_700` | `$color_t_white_700` | `--sui-color-t-white-700` | `rgba(255, 255, 255, .91)` |
| `tokens.color_t_white_800` | `$color_t_white_800` | `--sui-color-t-white-800` | `rgba(255, 255, 255, .96)` |
| `tokens.color_t_white_900` | `$color_t_white_900` | `--sui-color-t-white-900` | `rgba(255, 255, 255, .99)` |
| `tokens.color_teal_100` | `$color_teal_100` | `--sui-color-teal-100` | `#ECFBF9` |
| `tokens.color_teal_200` | `$color_teal_200` | `--sui-color-teal-200` | `#BCF1EC` |
| `tokens.color_teal_300` | `$color_teal_300` | `--sui-color-teal-300` | `#91E8DF` |
| `tokens.color_teal_400` | `$color_teal_400` | `--sui-color-teal-400` | `#68DFD3` |
| `tokens.color_teal_500` | `$color_teal_500` | `--sui-color-teal-500` | `#3DD6C6` |
| `tokens.color_teal_600` | `$color_teal_600` | `--sui-color-teal-600` | `#27B9AB` |
| `tokens.color_teal_700` | `$color_teal_700` | `--sui-color-teal-700` | `#1BA097` |
| `tokens.color_teal_800` | `$color_teal_800` | `--sui-color-teal-800` | `#007A78` |
| `tokens.color_teal_900` | `$color_teal_900` | `--sui-color-teal-900` | `#004B4A` |
| `tokens.color_transparent` | `$color_transparent` | `--sui-color-transparent` | `transparent` |
| `tokens.color_white` | `$color_white` | `--sui-color-white` | `#FFFFFF` |
| `tokens.color_yellow_100` | `$color_yellow_100` | `--sui-color-yellow-100` | `#FBF4DA` |
| `tokens.color_yellow_200` | `$color_yellow_200` | `--sui-color-yellow-200` | `#F7E2AC` |
| `tokens.color_yellow_300` | `$color_yellow_300` | `--sui-color-yellow-300` | `#F9D26F` |
| `tokens.color_yellow_400` | `$color_yellow_400` | `--sui-color-yellow-400` | `#F5BE2F` |
| `tokens.color_yellow_500` | `$color_yellow_500` | `--sui-color-yellow-500` | `#F09E00` |
| `tokens.color_yellow_600` | `$color_yellow_600` | `--sui-color-yellow-600` | `#C4790F` |
| `tokens.color_yellow_700` | `$color_yellow_700` | `--sui-color-yellow-700` | `#8F5814` |
| `tokens.color_yellow_800` | `$color_yellow_800` | `--sui-color-yellow-800` | `#5B3E13` |
| `tokens.color_yellow_900` | `$color_yellow_900` | `--sui-color-yellow-900` | `#3A2910` |

## colors / private Brand Tokens

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.alera` | `$alera` | `--sui-alera` | `#DA291C` |
| `tokens.core_quill` | `$core_quill` | `--sui-core-quill` | `#0762C8` |
| `tokens.pantone_0331` | `$pantone_0331` | `--sui-pantone-0331` | `#FCAEBB` |
| `tokens.pantone_0631` | `$pantone_0631` | `--sui-pantone-0631` | `#BF9BDE` |
| `tokens.pantone_0821` | `$pantone_0821` | `--sui-pantone-0821` | `#74D1EA` |
| `tokens.pantone_108` | `$pantone_108` | `--sui-pantone-108` | `#FEDB00` |
| `tokens.pantone_121` | `$pantone_121` | `--sui-pantone-121` | `#FCD757` |
| `tokens.pantone_163` | `$pantone_163` | `--sui-pantone-163` | `#FF9D6E` |
| `tokens.pantone_1645` | `$pantone_1645` | `--sui-pantone-1645` | `#FF6A39` |
| `tokens.pantone_1645U` | `$pantone_1645U` | `--sui-pantone-1645u` | `#FF7F61` |
| `tokens.pantone_1655` | `$pantone_1655` | `--sui-pantone-1655` | `#FC4C02` |
| `tokens.pantone_178` | `$pantone_178` | `--sui-pantone-178` | `#FF585D` |
| `tokens.pantone_1788` | `$pantone_1788` | `--sui-pantone-1788` | `#EE2737` |
| `tokens.pantone_2010` | `$pantone_2010` | `--sui-pantone-2010` | `#FFAD00` |
| `tokens.pantone_2015` | `$pantone_2015` | `--sui-pantone-2015` | `#F8CFA9` |
| `tokens.pantone_2146` | `$pantone_2146` | `--sui-pantone-2146` | `#00358E` |
| `tokens.pantone_2146U` | `$pantone_2146U` | `--sui-pantone-2146u` | `#365294` |
| `tokens.pantone_2253` | `$pantone_2253` | `--sui-pantone-2253` | `#BDE9C9` |
| `tokens.pantone_2281` | `$pantone_2281` | `--sui-pantone-2281` | `#D9EA9A` |
| `tokens.pantone_2286` | `$pantone_2286` | `--sui-pantone-2286` | `#7ACC00` |
| `tokens.pantone_2313` | `$pantone_2313` | `--sui-pantone-2313` | `#C39367` |
| `tokens.pantone_236` | `$pantone_236` | `--sui-pantone-236` | `#F1A7DC` |
| `tokens.pantone_239` | `$pantone_239` | `--sui-pantone-239` | `#DB3EB1` |
| `tokens.pantone_239U` | `$pantone_239U` | `--sui-pantone-239u` | `#DB55AA` |
| `tokens.pantone_2405` | `$pantone_2405` | `--sui-pantone-2405` | `#B0008E` |
| `tokens.pantone_2597` | `$pantone_2597` | `--sui-pantone-2597` | `#5C068C` |
| `tokens.pantone_2707` | `$pantone_2707` | `--sui-pantone-2707` | `#C3D7EE` |
| `tokens.pantone_2935` | `$pantone_2935` | `--sui-pantone-2935` | `#0057B7` |
| `tokens.pantone_2985` | `$pantone_2985` | `--sui-pantone-2985` | `#5BC2E7` |
| `tokens.pantone_305U` | `$pantone_305U` | `--sui-pantone-305u` | `#53CAEC` |
| `tokens.pantone_3255` | `$pantone_3255` | `--sui-pantone-3255` | `#2CD5C4` |
| `tokens.pantone_332` | `$pantone_332` | `--sui-pantone-332` | `#8CE2D0` |
| `tokens.pantone_354` | `$pantone_354` | `--sui-pantone-354` | `#00B140` |
| `tokens.pantone_355` | `$pantone_355` | `--sui-pantone-355` | `#009739` |
| `tokens.pantone_355U` | `$pantone_355U` | `--sui-pantone-355u` | `#18975E` |
| `tokens.pantone_368` | `$pantone_368` | `--sui-pantone-368` | `#78BE21` |
| `tokens.pantone_517` | `$pantone_517` | `--sui-pantone-517` | `#EBC6DF` |
| `tokens.pantone_533` | `$pantone_533` | `--sui-pantone-533` | `#202A44` |
| `tokens.pantone_5445` | `$pantone_5445` | `--sui-pantone-5445` | `#B7C9D3` |
| `tokens.pantone_705` | `$pantone_705` | `--sui-pantone-705` | `#F5DADF` |
| `tokens.pantone_7728` | `$pantone_7728` | `--sui-pantone-7728` | `#006845` |
| `tokens.pantone_7728U` | `$pantone_7728U` | `--sui-pantone-7728u` | `#457865` |
| `tokens.pantone_7743` | `$pantone_7743` | `--sui-pantone-7743` | `#44693D` |
| `tokens.pantone_7743U` | `$pantone_7743U` | `--sui-pantone-7743u` | `#5E745D` |
| `tokens.pantone_9141` | `$pantone_9141` | `--sui-pantone-9141` | `#F2EDC0` |
| `tokens.pantone_9160` | `$pantone_9160` | `--sui-pantone-9160` | `#F4E5C0` |
| `tokens.pantone_9222` | `$pantone_9222` | `--sui-pantone-9222` | `#E6D5C8` |
| `tokens.pantone_9361` | `$pantone_9361` | `--sui-pantone-9361` | `#DCD3E7` |
| `tokens.pantone_9441` | `$pantone_9441` | `--sui-pantone-9441` | `#C0E0EC` |
| `tokens.pantone_9500` | `$pantone_9500` | `--sui-pantone-9500` | `#BEE9E7` |
| `tokens.pantone_WarmRedU` | `$pantone_WarmRedU` | `--sui-pantone-warm-red-u` | `#FF665E` |
| `tokens.staples_tech` | `$staples_tech` | `--sui-staples-tech` | `#DA291C` |
| `tokens.staples_tech_black` | `$staples_tech_black` | `--sui-staples-tech-black` | `#3D3935` |
| `tokens.staples_tech_light` | `$staples_tech_light` | `--sui-staples-tech-light` | `#E45D50` |
| `tokens.true_red` | `$true_red` | `--sui-true-red` | `#DA291C` |
| `tokens.true_red_gray_dark` | `$true_red_gray_dark` | `--sui-true-red-gray-dark` | `#63666A` |
| `tokens.true_red_gray_light` | `$true_red_gray_light` | `--sui-true-red-gray-light` | `#A2AAAD` |
| `tokens.true_red_gray_medium` | `$true_red_gray_medium` | `--sui-true-red-gray-medium` | `#97999B` |
| `tokens.universal` | `$universal` | `--sui-universal` | `#EAAA00` |
| `tokens.workplace_primary` | `$workplace_primary` | `--sui-workplace-primary` | `#00635B` |
| `tokens.workplace_secondary` | `$workplace_secondary` | `--sui-workplace-secondary` | `#A8D3C4` |

## colors / staples Brand Tokens

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.brand_ars_blue` | `$brand_ars_blue` | `--sui-brand-ars-blue` | `#005C8A` |
| `tokens.brand_bright_red` | `$brand_bright_red` | `--sui-brand-bright-red` | `#FF3F21` |
| `tokens.brand_contract` | `$brand_contract` | `--sui-brand-contract` | `#751C59` |
| `tokens.brand_dark_premium` | `$brand_dark_premium` | `--sui-brand-dark-premium` | `#0056AC` |
| `tokens.brand_dark_rewards` | `$brand_dark_rewards` | `--sui-brand-dark-rewards` | `#C08B28` |
| `tokens.brand_easy_rewards` | `$brand_easy_rewards` | `--sui-brand-easy-rewards` | `#5B0069` |
| `tokens.brand_easy_rewards_primary_blue` | `$brand_easy_rewards_primary_blue` | `--sui-brand-easy-rewards-primary-blue` | `#0058D8` |
| `tokens.brand_easy_rewards_tint` | `$brand_easy_rewards_tint` | `--sui-brand-easy-rewards-tint` | `#7C008F` |
| `tokens.brand_hitouch_orange` | `$brand_hitouch_orange` | `--sui-brand-hitouch-orange` | `#FF6600` |
| `tokens.brand_light_rewards` | `$brand_light_rewards` | `--sui-brand-light-rewards` | `#FFD173` |
| `tokens.brand_premium` | `$brand_premium` | `--sui-brand-premium` | `#2A78C6` |
| `tokens.brand_primary` | `$brand_primary` | `--sui-brand-primary` | `#E42A11` |
| `tokens.brand_rewards` | `$brand_rewards` | `--sui-brand-rewards` | `#E0B769` |
| `tokens.brand_select` | `$brand_select` | `--sui-brand-select` | `#0E7477` |
| `tokens.brand_staples_blue` | `$brand_staples_blue` | `--sui-brand-staples-blue` | `#10A0D1` |
| `tokens.brand_staples_business_oat` | `$brand_staples_business_oat` | `--sui-brand-staples-business-oat` | `#FAEFE5` |

## colors / typography Tokens

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.color_text_accent_blue` | `$color_text_accent_blue` | `--sui-color-text-accent-blue` | `#0058D8` |
| `tokens.color_text_accent_green` | `$color_text_accent_green` | `--sui-color-text-accent-green` | `#048103` |
| `tokens.color_text_accent_orange` | `$color_text_accent_orange` | `--sui-color-text-accent-orange` | `#C74D00` |
| `tokens.color_text_accent_pink` | `$color_text_accent_pink` | `--sui-color-text-accent-pink` | `#912170` |
| `tokens.color_text_brand` | `$color_text_brand` | `--sui-color-text-brand` | `#E42A11` |
| `tokens.color_text_danger` | `$color_text_danger` | `--sui-color-text-danger` | `#B60609` |
| `tokens.color_text_disabled` | `$color_text_disabled` | `--sui-color-text-disabled` | `rgba(0, 0, 0, .23)` |
| `tokens.color_text_inverse` | `$color_text_inverse` | `--sui-color-text-inverse` | `#FFFFFF` |
| `tokens.color_text_link` | `$color_text_link` | `--sui-color-text-link` | `#086DD2` |
| `tokens.color_text_link_hover` | `$color_text_link_hover` | `--sui-color-text-link-hover` | `#0056AC` |
| `tokens.color_text_link_inverse` | `$color_text_link_inverse` | `--sui-color-text-link-inverse` | `#FFFFFF` |
| `tokens.color_text_link_inverse_hover` | `$color_text_link_inverse_hover` | `--sui-color-text-link-inverse-hover` | `#FFFFFF` |
| `tokens.color_text_link_secondary` | `$color_text_link_secondary` | `--sui-color-text-link-secondary` | `#000000` |
| `tokens.color_text_link_secondary_hover` | `$color_text_link_secondary_hover` | `--sui-color-text-link-secondary-hover` | `#4D4D4F` |
| `tokens.color_text_primary` | `$color_text_primary` | `--sui-color-text-primary` | `#000000` |
| `tokens.color_text_subtle` | `$color_text_subtle` | `--sui-color-text-subtle` | `#4D4D4F` |
| `tokens.color_text_subtlest` | `$color_text_subtlest` | `--sui-color-text-subtlest` | `#757575` |

## elevation

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.elevation_00` | `$elevation_00` | `--sui-elevation-00` | `none` |
| `tokens.elevation_01` | `$elevation_01` | `--sui-elevation-01` | `0px 1px 0px 0px rgba(0, 0, 0, .09)` |
| `tokens.elevation_02` | `$elevation_02` | `--sui-elevation-02` | `0px 3px 1px -1px rgba(0, 0, 0, .09)` |
| `tokens.elevation_03` | `$elevation_03` | `--sui-elevation-03` | `0px 4px 6px -2px rgba(0, 0, 0, .15)` |
| `tokens.elevation_04` | `$elevation_04` | `--sui-elevation-04` | `0px 8px 16px -4px rgba(0, 0, 0, .15)` |
| `tokens.elevation_05` | `$elevation_05` | `--sui-elevation-05` | `0px 12px 20px -8px rgba(0, 0, 0, .33)` |
| `tokens.elevation_06` | `$elevation_06` | `--sui-elevation-06` | `0px 20px 20px -8px rgba(0, 0, 0, .33)` |
| `tokens.elevation_bottom_sheet` | `$elevation_bottom_sheet` | `--sui-elevation-bottom-sheet` | `0px -8px 20px -8px rgba(0, 0, 0, .33)` |
| `tokens.elevation_footer` | `$elevation_footer` | `--sui-elevation-footer` | `0px -4px 8px -4px rgba(0, 0, 0, .23)` |

## typography / base Tokens

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
| `tokens.font_family` | `$font_family` | `--sui-font-family` | `Motiva` |
| `tokens.font_size_01` | `$font_size_01` | `--sui-font-size-01` | `12` |
| `tokens.font_size_02` | `$font_size_02` | `--sui-font-size-02` | `14` |
| `tokens.font_size_03` | `$font_size_03` | `--sui-font-size-03` | `16` |
| `tokens.font_size_04` | `$font_size_04` | `--sui-font-size-04` | `18` |
| `tokens.font_size_05` | `$font_size_05` | `--sui-font-size-05` | `20` |
| `tokens.font_size_06` | `$font_size_06` | `--sui-font-size-06` | `24` |
| `tokens.font_size_07` | `$font_size_07` | `--sui-font-size-07` | `28` |
| `tokens.font_size_08` | `$font_size_08` | `--sui-font-size-08` | `32` |
| `tokens.font_size_09` | `$font_size_09` | `--sui-font-size-09` | `36` |
| `tokens.font_size_10` | `$font_size_10` | `--sui-font-size-10` | `42` |
| `tokens.font_size_11` | `$font_size_11` | `--sui-font-size-11` | `48` |
| `tokens.font_size_12` | `$font_size_12` | `--sui-font-size-12` | `54` |
| `tokens.font_size_13` | `$font_size_13` | `--sui-font-size-13` | `60` |
| `tokens.font_size_14` | `$font_size_14` | `--sui-font-size-14` | `68` |
| `tokens.font_size_15` | `$font_size_15` | `--sui-font-size-15` | `76` |
| `tokens.font_size_16` | `$font_size_16` | `--sui-font-size-16` | `84` |
| `tokens.font_size_17` | `$font_size_17` | `--sui-font-size-17` | `92` |
| `tokens.font_weight_bold` | `$font_weight_bold` | `--sui-font-weight-bold` | `700` |
| `tokens.font_weight_extrabold` | `$font_weight_extrabold` | `--sui-font-weight-extrabold` | `800` |
| `tokens.font_weight_light` | `$font_weight_light` | `--sui-font-weight-light` | `300` |
| `tokens.font_weight_medium` | `$font_weight_medium` | `--sui-font-weight-medium` | `500` |
| `tokens.font_weight_regular` | `$font_weight_regular` | `--sui-font-weight-regular` | `400` |
| `tokens.letter_spacing_00` | `$letter_spacing_00` | `--sui-letter-spacing-00` | `` |
| `tokens.letter_spacing_01` | `$letter_spacing_01` | `--sui-letter-spacing-01` | `0.16` |
| `tokens.letter_spacing_02` | `$letter_spacing_02` | `--sui-letter-spacing-02` | `0.32` |
| `tokens.letter_spacing_03` | `$letter_spacing_03` | `--sui-letter-spacing-03` | `0.64` |
| `tokens.line_height_01` | `$line_height_01` | `--sui-line-height-01` | `1.25` |
| `tokens.line_height_02` | `$line_height_02` | `--sui-line-height-02` | `1.5` |
