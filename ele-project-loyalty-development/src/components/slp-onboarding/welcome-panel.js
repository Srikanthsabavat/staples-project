import React from 'react';
import styled from 'styled-components';
import { CircleIcon, useBreakpoint } from 'staples-ui';
import { typography } from 'staples-ui/dist/styles/fonts';
import { colors } from 'staples-ui/dist/styles/colors';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import CoinImage1 from '../../assets/Coin-img1.svg';
import CoinImage2 from '../../assets/Coin-img2.svg';
import CoinImage3 from '../../assets/Coin-img3.svg';
import ImportedImage from '../common/imported-image';

const constants = {
    headline: 'Welcome to Easy Rewards',
    subHeadline: <span>You&apos;re ready to start earning and redeeming!</span>,
    featuresIntro: <span><strong>You now also have access to Easy Rewards</strong> so you can make the most of every purchase.</span>,
    features: [
        {
            name: 'mkt-online',
            title: '1 point per $1 in store & online',
            details: 'The more you shop, the more you earn and your points never expire.',
            image:CoinImage1
        },
        {
            name: 'droplet-border',
            title: 'Earn even more on 3 categories',
            details: 'Choose what you buy most and change them as often as you want.',
            image:CoinImage2
        },
        {
            name: 'paper',
            title: 'Extras just for members',
            details: 'Access to exclusive offers, points for recycling ink & toner and more.',
            image:CoinImage3
        }
    ],
    featuresOutro: 'Start by personalizing how you earn points.'
};

const WelcomePanel = () => {
    const breakpoint = useBreakpoint();

    return (
        <Container>
            <Header>
                <CircleIcon color={'staples_red'} iconColor={'white'} name={'check'} size={['xxs', 'xs'].includes(breakpoint) ? 24 : 28} />
                <h2>{constants.headline}</h2>
                <p>{constants.subHeadline}</p>
            </Header>
            <Features>
                <Intro>{constants.featuresIntro}</Intro>
                {constants.features.map((feature) => (
                    <FeatureTile key={feature.name}>
                        <ImportedImage loadedImage={feature.image} width={'56px'} style={{ gridArea: 'icon' }} />
                        <h3>{feature.title}</h3>
                        <p>{feature.details}</p>
                    </FeatureTile>
                ))}
                <Outro>{constants.featuresOutro}</Outro>
            </Features>
        </Container>
    );
};

export default WelcomePanel;

const Container = styled.div`
    display: flex;
    flex-direction: column;
`;

const Header = styled.div`
    padding: 36px 36px 48px 36px;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: ${colors.white};
    text-align: center;

    h2 {
        margin: 0;
        padding-top: 12px;
        font-family: ${typography.type.motiva_bold};
        font-size: 26px;
        line-height: 36px; 
    }

    p {
        margin: 0;
        font-family: ${typography.type.motiva_light};
        font-size: 16px;
        line-height: 24px; 
    }

    ${mixinBreakpoint('xs', `
        padding: 20px 12px 32px 12px;

        h2 {
            font-size: 22px;
            line-height: 32px; 
        }

        p {
            font-size: 14px;
            line-height: 20px; 
        }
    `)}
`;

const Features = styled.div`
    padding: 48px 36px 44px 36px;
    display: flex;
    flex-direction: column;
    background-color: ${colors.light_gray_2};

    ${mixinBreakpoint('xs', `
        padding: 32px 12px 28px 12px;
    `)}
`;

const FeatureTile = styled.div`
    display: grid;
    --gap: 16px;
    --padding: 36px;
    grid-template-areas:
        'icon . title'
        'icon . details';
    grid-template-columns: auto var(--gap) auto;

    &:not(:last-child) {
        padding-bottom: var(--padding);
    }

    > h3 {
        grid-area: title;
        margin: 0;
    }

    > p {
        grid-area: details;
        margin: 0;
    }

    ${mixinBreakpoint('xs', `
        --gap: 12px;
        --padding: 28px;
    `)}
`;

const IntroOutro = styled.div`
    font-size: 16px;
    line-height: 24px;
    --padding: 40px;

    ${mixinBreakpoint('xs', `
        font-size: 14px;
        line-height: 20px;
        --padding: 28px;
    `)}
`;

const Intro = styled(IntroOutro)`
    font-family: ${typography.type.motiva};
    padding-bottom: var(--padding);

    strong {
        font-family: ${typography.type.motiva_medium};
    }
`;

const Outro = styled(IntroOutro)`
    font-family: ${typography.type.motiva_medium};
    padding-top: var(--padding);
`;