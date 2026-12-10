import React, { useCallback, useState } from 'react';
import { Button } from 'staples-ui';
import OnboardingDrawer from '@euf/ele-loyalty/lib/components/slp-onboarding/onboarding-drawer';
import handlers from './slp-favorites.msw';

export default {
    title: 'SLP/Onboarding Drawer',
    component: OnboardingDrawer,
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
            <Button onClickHandler={open}>Show Onboarding Drawer</Button>
            { show && <OnboardingDrawer apiProxy={'demo'} showDrawer={show} onClose={close} includeWelcome />}
        </React.Fragment>
    );
};


export const DrawerWithSampleData = Template.bind({});
DrawerWithSampleData.args = {
    title: 'SLP Onboarding',
    compLocation: 'Rewards',
    apiProxy: 'demo',
};
DrawerWithSampleData.parameters = { msw: { handlers } };