import React, { useState } from 'react';
import { Row, Column } from 'staples-ui';
import SLPFeaturedOffers from '@euf/ele-loyalty/lib/components/slp-offers/slp-featured-offers';
import './storybook-custom.css';

export default {
    title: 'SLP/Featured Offers',
    component: SLPFeaturedOffers,
    parameters: {
        layout: 'fullscreen',
        viewMode: 'docs',
    },
    args: {
        offerType: 'MASS/TARGETED/RECYCLING',
        columnCount: 3,
        showViewAll: false,
        isCarousel: true,
        title: 'Featured offers',
        isFeaturedOffers: true
    },
    argTypes: {
        offerType: {
            options: ['MASS', 'MASS/TARGETED/RECYCLING'],
            control: {
                type: 'select',
            },
        },
        isFeaturedOffers: true,
        columnCount: {
            options: [1, 2, 3, 4],
            control: {
                type: 'select',
            },
        },
        showViewAll: false,
        isCarousel: true,
        title: 'Featured offers'
    }
};


const OfferListTemplate = (args) => {

    return (
        <>
            <SLPFeaturedOffers apiProxy = 'rewards' simulate_xs />
        </>
    );
};


export const Offers = OfferListTemplate.bind({});

Offers.args = {};
Offers.parameters = {};


