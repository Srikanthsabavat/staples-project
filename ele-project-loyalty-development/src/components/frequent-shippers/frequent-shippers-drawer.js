import React, { useEffect, useRef } from 'react';
import { Drawer } from 'staples-ui/dist/components/Drawer/Drawer';
import { Link } from 'staples-ui/dist/components/Link/Link';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { linkTrack } from '../../analytics';
import shippingImg from './shipping.png';
import ImportedImage from '../common/imported-image';

const URL_ANDROID = 'https://play.google.com/store/apps/details?id=com.staplesconnect.app.twa&referrer=utm_source%3DStaples_App%26utm_medium%3Dreferral%26utm_campaign%3Dstaples_app_migration%26anid%3Dadmob';
const URL_IOS = 'https://apps.apple.com/us/app/staples-deals-shopping/id1570643833?utm_source=Staples_App&utm_medium=referral&utm_campaign=staples_app_migration';

const FrequentShippersDrawer = ({ showDrawer, onClose }) => {
    const drawerRef = useRef();

    useEffect(() => {
        if (showDrawer) {
            drawerRef.current?.open?.();
        } else {
            drawerRef.current?.close?.();
        }
    }, [showDrawer]);

    const onLink = (url) => (
        () => {
            if (typeof window !== 'undefined') {
                linkTrack('LOYALTY_FREQ_SHIPPER_STORE', url);
                window.open(url, '_blank');
            }
        }
    );

    return (
        <Drawer ref={drawerRef} onClose={() => onClose?.()}>
            <Drawer.Trigger><></></Drawer.Trigger>

            <Drawer.Content>
                <Drawer.Title>
                    Frequent Shippers
                    <Drawer.Close />
                </Drawer.Title>
                <Drawer.Body>
                    <Layout>
                        <ImageContainer>
                            <ImportedImage loadedImage={shippingImg} aria-hidden />
                        </ImageContainer>
                        <Headline>50 Points</Headline>
                        <Description>when you start a shipment using the Staples mobile app</Description>
                        <StoreLinks>
                            <h3>To get started, download our mobile app</h3>
                            <div>
                                <Link target={'_blank'} onClick={onLink(URL_ANDROID)}>
                                    <Icon size={'40'} name={'android'} />
                                </Link>
                                <Link target={'_blank'} onClick={onLink(URL_IOS)}>
                                    <Icon size={'40'} name={'apple'} />
                                </Link>
                            </div>
                        </StoreLinks>
                        <Terms>
                            Valid on UPS® and USPS® package drop-offs and full-service shipments in Staples® U.S. stores only. All other methods of shipping will not qualify. Not valid on Instacart, Door Dash or Uber Eats orders. Offer available to Staples Easy Rewards™ members only. For full-service shipments, member must provide membership number to associate at checkout. May be used for up to 10 shipments per Staples Easy Rewards member per week, nontransferable. Points only awarded on shipments with labels created in store or scanned through the Staples app for drop-off, processed by an associate and shipped by carrier. Earned points may take up to 21 days from the carrier receiving shipments) to appear in member&apos;s account. Offer may not be combined with any other Staples Easy Rewards promotion in a single transaction. Not valid on prior purchases or purchases made with Staples Advantage In-Store Purchase Program. Offer is subject to change or cancellation at any time. Staples Easy Rewards program terms and conditions apply. For full program details visit staples.com/easy. Limited time offer.
                        </Terms>
                    </Layout>
                </Drawer.Body>
            </Drawer.Content>
        </Drawer>
    ); };

FrequentShippersDrawer.propTypes = {
    onClose: PropTypes.func,
    showDrawer: PropTypes.bool
};

export default FrequentShippersDrawer;

const Layout = styled.div`
    display: grid;
    grid-template-areas:
        'image headline'
        'image description'
        'storelinks storelinks'
        'terms terms';
    row-gap: 0;
    column-gap: 18px;
    grid-template-columns: 120px auto;
`;

const Terms = styled.div`
    font-family: ${typography.type.motiva_light};
    font-size: 14px;
    grid-area: terms;
    margin: 36px 0;
`;

const Headline = styled.h2`
    font-family: ${typography.type.motiva_bold};
    font-size: 26px;
    grid-area: headline;
    align-self: self-end;
    margin: 0;
`;

const Description = styled.div`
    font-family: ${typography.type.motiva};
    font-size: 18px;
    grid-area:description;
    align-self: self-start;
`;

const ImageContainer = styled.div`
    border-radius: 50%;
    height: 120px;
    width: 120px;
    background-color: ${colors.light_gray_1};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    grid-area: image;

    img {
        width: 100%;
        height: auto;
    }
`;

const StoreLinks = styled.div`
    grid-area: storelinks;
    margin: 36px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;

    > div {
        display: flex;
        gap: 12px;
        justify-content: center;
    }
`;