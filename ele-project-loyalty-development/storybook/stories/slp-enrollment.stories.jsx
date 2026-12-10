// import React, { useCallback, useState } from 'react';
// import { Button } from 'staples-ui';
// import { rest } from 'msw';
// import SLPEnrollmentDrawer from '@euf/ele-loyalty/lib/components/slp-enrollment-drawer/slp-enrollment-drawer';
// import OnboardingDrawer from '@euf/ele-loyalty/lib/components/slp-onboarding/onboarding-drawer';
// import { createStore, combineReducers } from 'redux';
// import { Provider } from 'react-redux';
// import favoritesHandlers from './slp-favorites.msw';

// export default {
//     title: 'SLP/SLP Enrollment',
//     component: SLPEnrollmentDrawer,
//     parameters: {
//         layout: 'fullscreen',
//     }
// };

// // const store = { getStore: () => ({ foo: 'bar' }) };//createStore(combineReducers({}));
// const store = createStore( (state = {}) => state, { cartState: { res: { userProfile: { contact: { firstName: 'George', lastName: 'Washington', email: 'gw@staples.com' } } } } });
// console.log('Store: ', store);

// const SUCCESS_RESP = {
//     'msg': 'Profile have been created successfully',
//     'code': 'GRS_SUCCESS_PROFILE_ENROLLED',
//     'success': true,
//     'rewardsNumber': 1578901207,
//     'account': {
//         'rewardsTierCode': 'LOW',
//         'status': 'ACTIVE',
//         'termsAndConditionAccepted': 'N',
//         'storeNo': '349',
//         'contact': {
//             'firstName': 'Test Jay127',
//             'lastName': 'Eagle 127',
//             'address': {
//                 'addressLine1': '123 Staples Dr',
//                 'addressLine2': '',
//                 'city': 'Framingham',
//                 'state': 'MA',
//                 'countryCode': 'USA',
//                 'zipCode': '30033'
//             },
//             'phoneNumber': 9144848127,
//             'emailId': 'jayeagle82789@gmail.com',
//             'companyName': null,
//             'companyDesignation': null
//         },
//         'wallet': {
//             'walletId': null,
//             'status': 'ACTIVE',
//             'state': 'EARNONLY',
//             'balances': {
//                 'current': 0,
//                 'usable': 0,
//                 'locked': 0,
//                 'lifetime': 0,
//                 'lifetimeSpend': 0,
//                 'lifetimeSpendValue': 0,
//                 'available': 0,
//                 'refundable': 0
//             }
//         }
//     }
// };

// const handlers = [
//     rest.post('/demo/session/api/slpEnrollProxy/slpEnroll',
//         (req, res, ctx) => res(ctx.json(SUCCESS_RESP))),
//     ...favoritesHandlers
// ];


// const Template = (args) => {
//     const [show, setShow] = useState(false);
//     const open = useCallback(() => setShow(true));
//     const close = useCallback(() => setShow(false));

//     const [showOnboarding, setShowOnboarding] = useState(false);
//     const openOnboarding = useCallback(() => setShowOnboarding(true));
//     const closeOnboarding = useCallback(() => setShowOnboarding(false));


//     return (
//         <Provider store={store}>
//             <React.Fragment>
//                 <Button onClickHandler={open}>SLP Join Now</Button>
//                 <SLPEnrollmentDrawer showDrawer={show} onClose={close} onSuccess={openOnboarding} {...args} />
//                 { showOnboarding && <OnboardingDrawer apiProxy={'demo'} showDrawer={showOnboarding} onClose={closeOnboarding} /> }
//             </React.Fragment>
//         </Provider>
//     );
// };


// export const Drawer = Template.bind({});
// Drawer.args = {
//     title: 'Join Staples Easy Rewards',
//     compLocation: 'Rewards',
//     apiProxy: 'rewards',
// };
// Drawer.parameters = { msw: { handlers } };
