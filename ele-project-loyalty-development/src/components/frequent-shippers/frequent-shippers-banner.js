import React, { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import FrequentShippersDrawer from './frequent-shippers-drawer';
import { Logo } from 'staples-ui/dist/components/Icon/Logo';
import { useBreakpoint } from 'staples-ui/dist/utility/CustomHooks';
import { Link } from 'staples-ui/dist/components/Link/Link';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import easyBeans from './easy_beans.svg';
import shippingImg from './shipping.png';
import fiftyPointsImg from './img_50_points.svg';
import { linkTrack } from '../../analytics';
import ImportedImage from '../common/imported-image';

const FrequentShippersBanner = () => {
    const [showDrawer, setShowDrawer] = useState(false);
    const breakpoint = useBreakpoint();

    useEffect(() => {
        showDrawer && linkTrack('LOYALTY_FREQ_SHIPPER_DRAWER', '/grs/rewards/sr/loyaltycenter');
    }, [showDrawer]);

    return (
        <Banner>
            <Background>
                <BackgroundImages>
                    <ImportedImage loadedImage={easyBeans} style={easyBeansCss} />
                    <ImportedImage loadedImage={shippingImg} style={shippingImgCss} />
                </BackgroundImages>
            </Background>
            <ContentLayout>
                <Content>
                    <Logo name={'easy-rewards'} color={'brand'} width={LOGO_WIDTH[breakpoint] ?? LOGO_WIDTH.DEFAULT} customCSS={'grid-area: logo;'} />
                    <Points><ImportedImage aria-label="50 points" loadedImage={fiftyPointsImg} height="1em" width="auto" /></Points>
                    <Text>when you ship or drop off a package in store.</Text>
                    <FinePrint>Exclusions apply.</FinePrint>
                </Content>
                <Link color={'brand'} underline customCSS={'margin: 0;'} onClick={() => setShowDrawer(true)}>Get the app</Link>
            </ContentLayout>
            { showDrawer && <FrequentShippersDrawer showDrawer onClose={() => setShowDrawer(false)} /> }
        </Banner>
    );
};

export default FrequentShippersBanner;

const LOGO_WIDTH = {
    lg: 141,
    md: 141,
    sm: 134,
    xs: 141,
    DEFAULT: 141
};

const easyBeansCss = css`
    width: var(--beans-width);
    position: absolute;
    top: 0;
    right: 0;
`;

const shippingImgCss = css`
    width: var(--shipping-width);
    position: absolute;
    top: var(--shipping-y);
    left: 0;
`;

const Points = styled.div`
    grid-area: points;
    font-size: var(--points-fs);
    line-height: var(--points-lh);
    display: flex;
    align-items: center;
    height: 1.4em;
`;

const Text = styled.div`
    grid-area: text;
    font-size: var(--text-fs);
    line-height: var(--text-lh);
`;

const FinePrint = styled.div`
    grid-area: fine;
    color: ${colors.dark_gray_2};
    font-size: var(--fine-fs);
`;

const BackgroundImages = styled.div`
    position: relative;
    width: var(--images-width);
    height: 100%;
    flex-grow: 0;
    flex-shrink: 0;
`;

const Background = styled.div`
    display: flex;
    justify-content: stretch;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    &::before {
        content: '';
        display: block;
        flex: 1 0 var(--min-filler-bg);
    }

    &::after {
        content: '';
        display: block;
        flex: 0 1 var(--max-margin);
    }
`;

const ContentLayout = styled.div`
    display: flex;
    flex-direction: column;
    flex: 0 0 auto;
    z-index: 1;
    gap: var(--link-gap);
`;

const Content = styled.div`
    display: flex;
    flex-direction: column;
    max-width: var(--max-content-width);
`;

const Banner = styled.div`
    display: flex;
    position: relative;
    width: 100%;
    border-radius: 16px;
    padding: var(--padding);
    background-color: ${colors.light_gray_2};
    overflow: hidden;
    justify-content: space-around;
    /* background-image: url('../../assets/Retail.svg'), url('./easy_beans.svg'), url('./shipping.png'); */

    &::before {
        content: '';
        display: block;
        flex: 0 1 var(--max-margin);
    }

    &::after {
        content: '';
        display: block;
        flex: 0.5 0 var(--min-filler);
    }

    a {
        grid-area: link;
        font-family: ${typography.type.motiva_bold};
        font-size: var(--link-fs);
    }

    // Responsive vars:
    --padding: 32px 64px;
    --points-fs: 54px;
    --text-fs: 20px;
    --fine-fs: 14px;
    --link-fs: 20px;
    --beans-width: 197px;
    --shipping-width: 388px;
    --images-width: 522px;
    --max-margin: 96px;
    --min-filler: 523px;
    --min-filler-bg: 460px;
    --shipping-y: 8px;
    --points-lh: 60px;
    --text-lh: 24px;
    --link-gap: 24px;
    --max-content-width: unset;

    ${mixinBreakpoint('md', `
        --padding: 24px 32px;
        --points-fs: 50px;
        --text-fs: 18px;
        --link-fs: 18px;
        --beans-width: 184px;
        --shipping-width: 362px;
        --images-width: 391px;
        --max-margin: 32px;
        --min-filler: 402px;
        --min-filler-bg: 372px;
        --points-lh: normal;
        --text-lh: normal;
    `)}

    ${mixinBreakpoint('sm', `
        --padding: 24px;
        --points-fs: 45px;
        --text-fs: 14px;
        --link-fs: 16px;
        --beans-width: 128px;
        --shipping-width: 253px;
        --images-width: 247px;
        --max-margin: 16px;
        --min-filler: 211px;
        --min-filler-bg: 303px;
        --shipping-y: 53px;
        --fine-fs: 12px;
    `)}

    ${mixinBreakpoint('xs', `
        --padding: 16px 0 16px 16px;
        --points-fs: 28px;
        --text-fs: 16px;
        --fine-fs: 12px;
        --link-fs: 14px;
        --beans-width: 114px;
        --shipping-width: 224px;
        --images-width: 222px;
        --max-margin: 24px;
        --min-filler: 202px;
        --min-filler-bg: 185px;
        --shipping-y: 47px;
        --points-lh: 35px;
        --link-gap: 16px;
        --max-content-width: 169px;
    `)}

`;