import React, { useState } from 'react';
import { Row, Column } from 'staples-ui';
import SLPOffersList from '@euf/ele-loyalty/lib/components/slp-offers/slp-offers-list';
import SLPOffersTabs from '@euf/ele-loyalty/lib/components/slp-offers/slp-offers-tabs';
import './storybook-custom.css';
import SLPOffersDrawer from '@euf/ele-loyalty/lib/components/slp-offers/slp-offers-drawer';
import SkuOfferDetailsDrawer from '@euf/ele-loyalty/lib/components/slp-offers/sku-offer-details-drawer';

export default {
    title: 'SLP/OffersByType',
    component: SLPOffersList,
    parameters: {
        layout: 'fullscreen',
        viewMode: 'docs',
    },
    args: {
        offerType: 'MASS/TARGETED',
        columnCount: 3,
        showViewAll: true,
        isCarousel: false,
        title: ''
    },
    argTypes: {
        offerType: {
            options: ['MASS/TARGETED', 'TARGETED', 'MASS'],
            control: {
                type: 'select',
            },
        },
        columnCount: {
            options: [1, 2, 3, 4],
            control: {
                type: 'select',
            },
        },
        showViewAll: true,
        isCarousel: true,
        title: 'OFFERS'
    }
};


const OfferListTemplate = (args) => {


    return (
        <>
            <Row>
                <Column>
                    <SLPOffersDrawer apiProxy="rewards" showDrawer={true} />
                </Column>

                <Column>
                    {/* Comment code router() in this component and validate in local */}
                    {/* <SkuOfferDetailsDrawer
                        apiProxy="rewards"
                        showDrawer={true} offerId={'1756514'}
                        isEnrolled={true} title={'Saample'} onOpen={() => { }}
                        onClose={() => { }}
                        activateOfferDrawerCallback={() => { }}
                        enrollSuccessCallback={() => { }} /> */}
                </Column>

            </Row>
            <Row>

                <Column>
                    <SLPOffersTabs />
                </Column>
            </Row>
        </>
    );
};


export const Offers = OfferListTemplate.bind({});

Offers.args = {};
Offers.parameters = {};


