import React, { createContext, useContext } from 'react';
import PropTypes from 'prop-types';
import { tokens } from 'staples-ui/dist/styles/tokens';

export const [DEFAULT, LEGACY] = [0, 1];

const EasyRewardsThemeContext = createContext(DEFAULT);

const THEME_PROPS = {
    color_icon: ['brand_primary', 'brand_easy_rewards'],
    color_border: ['color_border_boldest', 'brand_easy_rewards'], // Ways to Earn tiles
    color_border_accent: ['color_border_brand', 'brand_easy_rewards'], // Print Coupon tile
    color_bpc_icon: ['color_gray_900', 'color_icon_inverse'], // BPC iconColor
    color_bpc_icon_bg: ['color_icon_inverse', 'brand_easy_rewards'], //BPC color
    color_text: ['color_text_primary', 'brand_easy_rewards'], // Print Coupon
    color_text_accent: ['color_text_brand', 'brand_easy_rewards'], // Membership benefits
    button_variant_primary: ['primary', 'easyRewards'], // Ways to earn/Print Services
    button_variant_navigation: ['secondary', 'easyRewards'], // Summary Shop now button
    color_button_secondary: ['color_gray_400', 'brand_easy_rewards'] // BPC edit button, Offers Activate All button
};

// The returned themeProps object contains the resolved theme values based on the current theme.
// This hook abstracts the theme context and provides easy access to the resolved theme properties.
// They can be used directly as a prop passed into a staples-ui component: <Icon name="example" color={themeProps.color_icon} />,
// or as the key to the staples-ui token in a css/styled-component: background-color: ${tokens[themeProps.color_icon]};
export const useEasyRewardsTheme = () => {
    const theme = useContext(EasyRewardsThemeContext);
    const themeProps = Object.entries(THEME_PROPS).reduce((acc, [key, value]) => {
        acc[key] = value[theme];
        return acc;
    }, {});

    const themeTokens = Object.entries(themeProps).filter(([key]) => key.startsWith('color_')).reduce((acc, [key, value]) => {
        acc[key] = tokens[value];
        return acc;
    }, {});

    return { themeProps, themeTokens }; // Theme could also be passed back here, but we should avoid needing it directly
};

export const EasyRewardsThemeProvider = ({ theme=DEFAULT, children }) => (
    <EasyRewardsThemeContext.Provider value={theme}>
        {children}
    </EasyRewardsThemeContext.Provider>
);

EasyRewardsThemeProvider.propTypes = {
    theme: PropTypes.number,
    children: PropTypes.node
};
