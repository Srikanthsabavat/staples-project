import { installBrowserRollouts } from '../utility/browserRollouts'
import { tokens, textColorByBackground } from './tokens'

installBrowserRollouts()

/**
 * The exported theme shape includes compatibility values for consuming applications.
 * Staples UI currently reads name, tokens.color_icon_brand, components.color,
 * components.colorName, components.button, components.icon.brandcolorname,
 * components.spinner, and components.timer. The id, components.icon.brandcolor,
 * components.drawer, and components.link values are retained for consumers but are
 * not read by the current Staples UI implementation.
 */
export const themes = {
  default: {
    id: 'def1',
    name: 'default',
    tokens: {
      color_icon_brand: tokens.color_icon_brand,
    },
    components: {
      color: tokens.color_red_600,
      colorName: 'color_red_600',
      button: {
        background: {
          primary: tokens.color_red_600,
          secondary: tokens.color_white,
          text: tokens.color_t_white_900,
          reward: tokens.brand_rewards,
          outlined: tokens.color_white,
          premium: tokens.brand_premium,
          easyRewards: tokens.brand_easy_rewards,
        },
        hover: {
          primary: tokens.color_red_500,
          secondary: tokens.color_white,
          text: tokens.color_gray_100,
          reward: tokens.brand_light_rewards,
          premium: tokens.brand_dark_premium,
        },
        textColor: {
          primary: textColorByBackground['color_red_600'],
          secondary: textColorByBackground['color_white'],
          text: textColorByBackground['color_t_white_900'],
          reward: textColorByBackground['brand_rewards'],
          outlined: textColorByBackground['color_white'],
          premium: textColorByBackground['brand_premium'],
          easyRewards: textColorByBackground['brand_easy_rewards'],
        },
      },
      icon: {
        brandcolor: tokens.color_icon_brand,
        brandcolorname: 'color_icon_brand',
      },
      spinner: {
        brandcolor: tokens.color_red_600,
      },
      timer: {
        color: tokens.color_red_600,
      },
      drawer: {
        color: tokens.color_red_600,
        text: textColorByBackground['color_red_600'],
      },
      link: {
        color: textColorByBackground['color_red_600'],
      },
    },
  },
  SWS: {
    id: 'sws3',
    name: 'southwest',
    tokens: {
      color_icon_brand: tokens.color_navy_600,
    },
    components: {
      color: tokens.color_navy_600,
      colorName: 'color_navy_600',
      button: {
        background: {
          primary: tokens.color_navy_600,
          secondary: tokens.color_white,
          text: tokens.color_t_white_900,
          reward: tokens.brand_rewards,
        },
        hover: {
          primary: tokens.color_navy_400,
          secondary: tokens.color_white,
          text: tokens.color_gray_200,
          reward: tokens.brand_light_rewards,
        },
        textColor: {
          primary: textColorByBackground['color_navy_600'],
          secondary: textColorByBackground['color_white'],
          text: textColorByBackground['color_t_white_900'],
          reward: textColorByBackground['brand_rewards'],
        },
      },
      icon: {
        brandcolor: tokens.color_navy_600,
        brandcolorname: 'color_navy_600',
      },
      spinner: {
        brandcolor: tokens.color_navy_600,
      },
      timer: {
        color: tokens.color_navy_600,
      },
      drawer: {
        color: tokens.color_navy_600,
        text: textColorByBackground['color_navy_600'],
      },
      link: {
        color: textColorByBackground['color_navy_600'],
      },
    },
  },
}
