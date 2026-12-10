/*
 * Disposable fixture for manually exercising the token migration CLI.
 *
 * Run one migration at a time against this file. Commands without `:fix`
 * report matches and leave the fixture unchanged; fix commands rewrite it.
 * Restore the file between fix runs to keep every case available.
 */

import { colors } from 'staples-ui/dist/styles/colors'

// Intentionally deprecated input: the breaking migration replaces this with
// `import { tokens } from "staples-ui/dist/styles/tokens"`.
import { typographyTokens } from 'staples-ui/dist/styles/tokens/typography'

// Breaking token migrations. These token names are mirrored in the SCSS
// fixture so both language-specific migration paths exercise the same set.
const breakingMember = typographyTokens.textColors.text_primary
const breakingLinkMember = typographyTokens.linkColors.text_link
const breakingOptionalMember = tokens?.icon_brand
const breakingBracket = tokens['border_primary']
const breakingBrandMember = tokens.rewards
const breakingTextMember = tokens.text_primary
const breakingDirectLinkMember = tokens.text_link
const breakingIconMember = tokens.icon_brand
const breakingBorderMember = tokens.border_primary
const breakingDisabledTextMember = tokens.color_text_disable
const breakingDisabledIconMember = tokens.color_icon_disable
const breakingDisabledBorderMember = tokens.color_border_disable
const breakingDisabledBackgroundMember = tokens.background_disable
const breakingOverlayMember = tokens.overlay
const breakingWorkplacePrimaryMember = tokens.primary
const breakingWorkplaceSecondaryMember = tokens.secondary
const breakingCompactLineHeightMember = tokens.Line_height_01
const breakingComfortableLineHeightMember = tokens.Line_height_02

// Unrelated JavaScript usage must remain unchanged by brand token migrations.
const rewards = 'rewards'
const rewardsMetadata = { rewards: 'customer rewards' }
const customerRewards = customer.rewards
const rewardsMessage = <div>rewards</div>
console.log('rewards')
console.log('rewaards')

// Legacy JavaScript colors came from the colors export. The migration moves
// explicit dot and bracket access to the combined tokens export. Exact-value
// mappings preserve the rendered color.
const legacyJavaScriptMember = colors.staples_red
const legacyJavaScriptBracket = colors['dark_gray_1']

// Some legacy colors have no exact token value. The separate approximate
// command reports or migrates these for visual review; light_gray_3 (#ececec)
// maps to color_gray_200 (#ddd).
const legacyApproximateColor = colors.light_gray_3

// Same-name entries still move from the legacy colors export to tokens, but
// already-migrated tokens.ink_gray references must not be reported again.
const legacySameNameColor = colors.ink_gray

// Dynamic legacy lookups cannot be renamed safely. The colors import and this
// fallback remain in place so existing prop values keep resolving.
const legacyDynamicColorName = 'staples_red'
const legacyDynamicColor = colors[legacyDynamicColorName]

const stylesheetSamples = `
  @import 'staples-ui/dist/styles/staplesui';

  .migration-test {
    box-shadow: 0 0 0 1px $transparent;
    background-color: $staples_red;
    outline-color: var(--sui-link-blue);
  }
`

// A unique match is reported by --no-choice.
const uniqueHardCodedColor = '#F7BABA'

// A value shared by multiple tokens is reported by --choice.
const choiceHardCodedColor = '#FBEBEB'

const hardCodedTypography = `
  font-size: 12px;
  letter-spacing: 0.16px;
`

const hardCodedElevation = `
  box-shadow: 0px 4px 6px -2px rgba(0, 0, 0, .15);
`

export {
  breakingMember,
  breakingOptionalMember,
  breakingBracket,
  breakingBrandMember,
  breakingTextMember,
  breakingDirectLinkMember,
  breakingIconMember,
  breakingBorderMember,
  breakingDisabledTextMember,
  breakingDisabledIconMember,
  breakingDisabledBorderMember,
  breakingDisabledBackgroundMember,
  breakingOverlayMember,
  breakingWorkplacePrimaryMember,
  breakingWorkplaceSecondaryMember,
  breakingCompactLineHeightMember,
  breakingComfortableLineHeightMember,
  rewards,
  rewardsMetadata,
  customerRewards,
  rewardsMessage,
  breakingLinkMember,
  legacyJavaScriptMember,
  legacyJavaScriptBracket,
  legacyApproximateColor,
  legacySameNameColor,
  legacyDynamicColorName,
  legacyDynamicColor,
  stylesheetSamples,
  uniqueHardCodedColor,
  choiceHardCodedColor,
  hardCodedTypography,
  hardCodedElevation,
}
