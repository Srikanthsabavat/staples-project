/*
 * Disposable JSX fixture for manually exercising breaking token migrations.
 * Restore this file after running the breaking migrate command.
 */

import { tokens } from "staples-ui/dist/styles/tokens";

const migratedStyles = {
  color: tokens.text_primary,
  borderColor: tokens["border_primary"],
  rewardsColor: tokens.rewards,
  disabledTextColor: tokens.color_text_disable,
  disabledIconColor: tokens.color_icon_disable,
  disabledBorderColor: tokens.color_border_disable,
  disabledBackgroundColor: tokens.background_disable,
  overlayColor: tokens.overlay,
  workplacePrimaryColor: tokens.primary,
  workplaceSecondaryColor: tokens.secondary,
  compactLineHeight: tokens.Line_height_01,
  comfortableLineHeight: tokens.Line_height_02
};

// Names used as application data, labels, object keys, unrelated object
// members, props, and rendered text must remain unchanged.
const tokenMetadata = {
  text_primary: "text_primary",
  border_primary: "border_primary",
  rewards: "rewards"
};
const unrelatedThemeValue = theme.text_primary;

export function TokenMigrationFixture() {
  return (
    <div data-token-name="text_primary">
      text_primary, border_primary, and rewards
      <span tokenName="rewards" style={migratedStyles}>
        {tokenMetadata.rewards}
      </span>
    </div>
  );
}

export { tokenMetadata, unrelatedThemeValue };
