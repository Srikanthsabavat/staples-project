import React from 'react';
import DigitalLoyaltyCard from '@euf/ele-loyalty/lib/components/digital-loyalty-card/digital-loyalty-card';

export default {
    title: 'SLP/Digital Card',
    component: DigitalLoyaltyCard,
    parameters: {
        layout: 'fullscreen',
    },
};

const Template = () => {

    return (
        <>
           <DigitalLoyaltyCard responsiveBreakPoints={['lg', 'sm', 'xs']} label={'Show my card'} />
        </>
    );
};

export const DigitalLoyaltyCardS = Template.bind({});

DigitalLoyaltyCardS.args = {};
DigitalLoyaltyCardS.parameters = {};
