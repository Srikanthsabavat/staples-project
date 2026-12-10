/**
 * All below defined tokens are referenced from Figma compos of below links:
 * Colors : https://www.figma.com/design/6YwwbkZdLOThm6szxubsg2/StaplesUI---Foundations-Library?node-id=3186-3007&t=1kDoNaeyvKYisTrx-0
 * Typography : https://www.figma.com/design/6YwwbkZdLOThm6szxubsg2/StaplesUI---Foundations-Library?node-id=3272-4846&p=f&t=k7QTOYltFnhVr4jP-0
 * Elevation : https://www.figma.com/design/6YwwbkZdLOThm6szxubsg2/StaplesUI---Foundations-Library?node-id=3280-1923&t=LElNpAo3RhsTHVzX-1
 * Please refer and reachout to UX for any updates
 */
import { colors } from './colors'
import { baseTokens as baseColor, typographyTokens as typographyColorTokens, iconTokens, borderTokens, backgroundTokens, inkTokens, staplesBrandTokens, privateBrandTokens } from './tokens/colors'
import { elevation_00, elevation_01, elevation_02, elevation_03, elevation_04, elevation_05, elevation_06, elevation_bottom_sheet, elevation_footer } from './tokens/elevation'
import { baseTokens as baseTypography, titleTokens, bodyCopyTokens, priceLinkTokens } from './tokens/typography'

const colorTokens = {...baseColor.redPalette, ...baseColor.pinkPalette, ...baseColor.earthPalette, ...baseColor.orangePalette, ...baseColor.yellowPalette, ...baseColor.greenPalette, ...baseColor.bluePalette, ...baseColor.navyPalette, ...baseColor.tealPalette, ...baseColor.grayPalette, ...baseColor.transparentWhitePalette, ...baseColor.transparentBlackPalette, ...typographyColorTokens.textColors, ...typographyColorTokens.linkColors, ...iconTokens, ...borderTokens, ...backgroundTokens.overlay, ...backgroundTokens.background, ...backgroundTokens.backgroundInteractive, ...backgroundTokens.backgroundSupport, ...inkTokens, ...staplesBrandTokens.staples, ...staplesBrandTokens.easyRewards, ...staplesBrandTokens.rewards, ...staplesBrandTokens.programs, ...privateBrandTokens.pickMeUpProvision, ...privateBrandTokens.perk, ...privateBrandTokens.perkEco, ...privateBrandTokens.staplesTech, ...privateBrandTokens.trueRed, ...privateBrandTokens.workplace, ...privateBrandTokens.alera, ...privateBrandTokens.quill, ...privateBrandTokens.universal }

export const colorNames = Object.keys(colorTokens)

const VisualFilterIconColors = {
  red: {
    ic: 'color_red_600',
    bg: colorTokens['color_red_100']
  },
  blue: {
    ic: 'ink_blue',
    bg: colorTokens['ink_blue']
  },
  green: {
    ic: 'color_green_600',
    bg: colorTokens['color_green_100']
  },
  orange: {
    ic: 'color_orange_500',
    bg: colorTokens['color_yellow_100']
  },
  black: {
    ic: 'color_black',
    bg: colorTokens['color_gray_100']
  },
  pink: {
    ic: 'color_pink_700',
    bg: colorTokens['color_pink_100']
  },
}

export const getVisualFilterIconColor = (iconColor) => {
  const obj = VisualFilterIconColors[iconColor]
  const defaultObj = VisualFilterIconColors['red']
  return obj.ic ?? defaultObj.ic
}

export const getVisualFilterIconBackgroundColor = (iconColor) => {
  const obj = VisualFilterIconColors[iconColor]
  const defaultObj = VisualFilterIconColors['red']
  return obj.bg ?? defaultObj.bg
}

export function getLabelBGColors(disabled, labelBGColor) {
  if (disabled) {
    return colorTokens.color_gray_100
  }
  if (labelBGColor) {
    return colorTokens[labelBGColor] || colors[labelBGColor]
  }
  return colorTokens.background_primary
}

export const textColorByBackground = {
  background_primary: 'black',
  background_subtle: 'black',
  background_bold: 'black',
  background_boldest: 'white',
  background_brand: 'white',
  background_accent_blue: 'white',
  background_accent_green: 'white',
  background_accent_orange: 'white',
  background_accent_pink: 'white',
  background_accent_yellow: 'black',
  background_primary_hover: 'black',
  background_primary_active: 'black',
  background_secondary: 'black',
  background_secondary_hover: 'black',
  background_secondary_active: 'black',
  background_brand_hover: 'white',
  background_brand_active: 'white',
  background_premium: 'white',
  background_premium_hover: 'white',
  background_premium_active: 'white',
  background_disabled: 'black',
  background_danger: 'black',
  background_warning: 'black',
  background_success: 'black',
  background_info: 'black',
  background_other: 'black',
  brand_ars_blue: 'white',
  color_black: 'white',
  color_blue_100: 'black',
  color_blue_200: 'black',
  color_blue_300: 'black',
  color_blue_500: 'white',
  color_earth_100: 'black',
  color_earth_200: 'black',
  color_earth_300: 'black',
  color_earth_400: 'black',
  color_earth_500: 'white',
  color_gray_100: 'black',
  color_gray_200: 'black',
  color_gray_300: 'black',
  color_gray_400: 'black',
  color_gray_500: 'white',
  color_gray_600: 'white',
  color_gray_800: 'white',
  color_green_100: 'black',
  color_green_200: 'black',
  color_green_300: 'black',
  color_green_400: 'black',
  color_green_600: 'black',
  color_navy_100: 'black',
  color_navy_200: 'black',
  color_navy_300: 'black',
  color_navy_400: 'black',
  color_navy_600: 'white',
  color_orange_100: 'black',
  color_orange_200: 'black',
  color_orange_300: 'black',
  color_orange_400: 'black',
  color_orange_500: 'white',
  color_pink_100: 'black',
  color_pink_200: 'black',
  color_pink_300: 'black',
  color_pink_400: 'black',
  color_pink_500: 'black',
  color_pink_600: 'white',
  color_pink_700: 'white',
  color_red_100: 'black',
  color_red_200: 'black',
  color_red_300: 'white',
  color_red_400: 'black',
  color_red_600: 'white',
  color_red_700: 'white',
  color_t_black_100: 'black',
  color_t_black_200: 'black',
  color_teal_100: 'black',
  color_teal_200: 'black',
  color_teal_300: 'black',
  color_teal_400: 'black',
  color_teal_600: 'white',
  color_white: 'black',
  color_yellow_100: 'black',
  color_yellow_200: 'black',
  color_yellow_300: 'black',
  color_yellow_400: 'black',
  color_yellow_500: 'black',
  color_yellow_600: 'black',
  brand_contract: 'white',
  brand_dark_premium: 'white',
  brand_dark_rewards: 'black',
  brand_easy_rewards: 'white',
  brand_easy_rewards_primary_blue: 'white',
  brand_easy_rewards_tint: 'black',
  gray_gradient: 'black',
  brand_hitouch_orange: 'white',
  ink_black: 'white',
  ink_blue: 'white',
  ink_cyan: 'black',
  ink_gray: 'black',
  ink_green: 'black',
  ink_light_black: 'white',
  ink_light_cyan: 'black',
  ink_light_gray: 'black',
  ink_light_magenta: 'black',
  ink_light_yellow: 'black',
  ink_magenta: 'black',
  ink_orange: 'black',
  ink_red: 'black',
  ink_violet: 'black',
  ink_yellow: 'black',
  brand_light_rewards: 'black',
  brand_premium: 'white',
  brand_rewards: 'black',
  brand_select: 'white',
  brand_staples_blue: 'black',
  color_t_white_900: 'black',
}

const typographyTokens = { ...baseTypography.fontFamilies, ...baseTypography.fontSize, ...baseTypography.lineHeight, ...baseTypography.fontWeight, ...baseTypography.letterSpacing, ...titleTokens, ...bodyCopyTokens, ...priceLinkTokens}
const elevationTokens = { elevation_00, elevation_01, elevation_02, elevation_03, elevation_04, elevation_05, elevation_06, elevation_bottom_sheet, elevation_footer }

export const tokens = { ...colorTokens, ...typographyTokens, ...elevationTokens }
