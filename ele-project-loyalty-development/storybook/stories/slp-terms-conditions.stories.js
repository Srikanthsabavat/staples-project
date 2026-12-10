import React, { useCallback, useState } from 'react';
import { Button } from 'staples-ui';
import TermsAndConditionsDrawer from '@euf/ele-loyalty/lib/components/slp-terms-and-conditions/terms-conditions-drawer';

export default {
    title: 'SLP/Terms and Conditions',
    component: TermsAndConditionsDrawer,
    parameters: {
        layout: 'fullscreen',
    },
};

const Template = (args) => {
    const [show, setShow] = useState(false);
    const open = useCallback(() => setShow(true), []);
    const close = useCallback(() => setShow(false), []);

    return (
        <React.Fragment>
            <Button onClickHandler={open}>{ args.loyaltyOnly ? 'Loyalty Only' : 'Staples & Loyalty' }</Button>
            { show && <TermsAndConditionsDrawer loyaltyOnly={args.loyaltyOnly} showDrawer={show} onClose={close}/>}
        </React.Fragment>
    );
};

export const LoyaltyOnly = Template.bind({});
LoyaltyOnly.args = {
    loyaltyOnly: true,
};

export const StaplesAndLoyalty = Template.bind({});
StaplesAndLoyalty.args = {
    loyaltyOnly: false,
};
