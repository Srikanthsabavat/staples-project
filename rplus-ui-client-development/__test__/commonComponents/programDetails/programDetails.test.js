/* eslint-disable no-undef */
import React from 'react';
import { shallow } from 'enzyme';
import { atcReducer, atlReducer, bopisReducer } from '@euf/cc-ui-components/src/cart';
import ProgramDetails, { mapDispatchToProps } from '../../../../src/client/commonComponents/programDetails/programDetails';
import CancelMembership from '../../../../src/client/commonComponents/programDetails/cancelMembership';
import { applyMiddleware, createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import headerReducer from '@euf/ele-hf/lib/redux/reducers';
import { intlReducer } from 'react-intl-redux';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';

xdescribe('<ProgramDetails />', () => {
    const initialState = window.__PRELOADED_STATE__;
    const cartState = Object.assign({}, { atcState: atcReducer }, { atlState: atlReducer }, { bopisState: bopisReducer });
    const allReducers = Object.assign({}, {
        intl: intlReducer,
        form: formReducer
    },
    cartState,
    plusBenefitsState,
    { siteVariables: siteVariablesReducer },
    headerReducer);
    const store = createStore(combineReducers(allReducers), initialState,
        composeWithDevTools(applyMiddleware(thunkMiddleware)));

    // const defaultProps = {
    //     programInfo: {
    //         membership: {
    //             joinDate: 'Mon Nov 05 16:06:43 EST 2018',
    //             membershipType: 'REWARDSPLUS',
    //             membershipStatus: 'OPTIMISTICALLY_ENROLLED',
    //             rewardsId: '3251540955',
    //             subscriptionType: 'PAID',
    //             currentTermStartDate: 'Fri Jun 12 04:47:12 EDT 2020',
    //             currentTermEndDate: 'Sat Jun 12 04:47:12 EDT 2021',
    //             membershipId: 'a4422a24-bfb1-469c-aba8-375f5307e605',
    //             autoRenewIndicator: true
    //         },
    //         savings: [
    //             {
    //                 type: 'LTS',
    //                 amount: '1667.56'
    //             }
    //         ],
    //         benefits: [
    //             {
    //                 type: 'Free Next day delivery type',
    //                 title: 'Free Next day delivery Title',
    //                 description: 'Free Next day delivery description',
    //                 precedence: '1'
    //             },
    //             {
    //                 type: 'Paper Benefits type',
    //                 title: 'Paper Benefits Title',
    //                 description: 'Paper Benefits description',
    //                 precedence: '2'
    //             },
    //             {
    //                 type: 'Rewards type',
    //                 title: 'Rewards Title',
    //                 description: 'Rewards description',
    //                 precedence: '2'
    //             },
    //             {
    //                 type: 'Low price type',
    //                 title: 'Low price Title',
    //                 description: 'Low price description',
    //                 precedence: '2'
    //             },
    //             {
    //                 type: 'Business Exclusive Pricing type',
    //                 title: 'Business Exclusive Pricing Title',
    //                 description: 'Business Exclusive Pricing description',
    //                 precedence: '2'
    //             }
    //         ]
    //     },
    //     staticConstants: {
    //         "programDetails": {
    //             "heading": "PROGRAM DETAILS",
    //             "membershipType": "Membership type",
    //             "memberSince": "Member since",
    //             "lifetimeSavings": "Lifetime savings †",
    //             "renewDate": "Renew date",
    //             "expirationDate": "Expiration date",
    //             "manageCards": "Manage saved cards",
    //             "manageCardsLink": "/gus/sdc/profileinfo/card",
    //             "managePicks": "Manage Custom Picks",
    //             "managePicksLink": "/membership/rewards-plus#/sku",
    //             "cancelMemButton": "Cancel membership",
    //             "cancelMemLink": "javascript:void(0);",
    //             "numberOfUsers": "Number of users",
    //             "userName": "Membership Owner",
    //             "shipTo": "Membership Ship-To",
    //             "pleaseSelect": "Please select",
    //             "managePayment": "Manage saved cards",
    //             "managePaymentLink": "/gus/sba/profileinfo/user/manage",
    //             "shipToLink": "javascript:void(0);",
    //             "membershipOwnerLink": "javascript:void(0);",
    //             "autoRenew": "Auto-Renew:",
    //             "autoRenewEnabled": "Enabled",
    //             "autoRenewDisabled": "Disabled",
    //             "autoRenewUnknown": "Unknown",
    //         }
    //     },
    //     cnclMbrshpRes: {

    //     },
    // }

    /**
     * Factory function to create a shallowWrapper for the ProgramDetails component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    // eslint-disable-next-line no-unused-vars
    const setup = (props = {}, state = null) =>
        //return shallow(<Provider store={store}><ProgramDetails {...defaultProps} /></Provider>);
        shallow(<ProgramDetails store={store} {...defaultProps} />).dive();


    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    // it('renders correctly', () => {
    //     const tree = renderer.create(<Provider store={store}><ProgramDetails /></Provider>).toJSON;
    //     // expect(tree).toMatchSnapshot();
    // });

    // it('check method calls errorNotificationCheck, openErrorStatusNotify, openDateErrorStatusNotify and openNoDataErrorStatusNotify', ()=>{
    //     const wrapper = setup();

    //     const spy1 = jest.spyOn(wrapper.instance(), 'errorNotificationCheck')
    //     .mockImplementation(()=>{});

    //     const spy2 = jest.spyOn(wrapper.instance(), 'openErrorStatusNotify')
    //     .mockImplementation(() =>{});

    //     const spy3 = jest.spyOn(wrapper.instance(), 'openDateErrorStatusNotify')
    //     .mockImplementation(()=>{});

    //     const spy4 = jest.spyOn(wrapper.instance(), 'openNoDataErrorStatusNotify')
    //     .mockImplementation(()=>{});

    //     expect(spy1).toHaveBeenCalled();
    //     expect(spy2).toHaveBeenCalled();
    //     expect(spy3).toHaveBeenCalled();
    //     expect(spy4).toHaveBeenCalled();
    // })

    it('find out container with progDetails class', () => {
        const wrapper = setup();
        expect(wrapper.find('.progDetails')).toBeDefined();
    });

    it('find the content present on ProgramDetails Component', () => {
        const wrapper = setup();
        expect(wrapper.find('.programDetails__progDetails').find('h2').text()).toBe('PROGRAM DETAILS');
        expect(wrapper.find('.programDetails__memContainer').at(0).find('.programDetails__prdHeaders').text()).toBe('Membership type');
        expect(wrapper.find('.programDetails__memContainer').at(1).find('.programDetails__prdHeaders').at(0).text()).toBe('Member since');
        expect(wrapper.find('.programDetails__memContainer').at(1).find('.programDetails__prdHeaders').at(1).text()).toBe('Renew date');
        // expect(wrapper.find('.programDetails__memContainer').at(2).find('.programDetails__prdHeaders').at(0).text()).toBe('Number of users');
        // expect(wrapper.find('.programDetails__memContainer').at(3).find('.programDetails__prdHeaders').text()).toBe('Membership Ship-To');
    });

    it('find out program details links and its content for plus membership', () => {
        const wrapper = setup();

        expect(wrapper.find('.programDetails__padtop36').at(0).find('a').text()).toBe('Manage saved cards');
        expect(wrapper.find('.programDetails__padtop36').at(1).find('a').text()).toBe('Manage Custom Picks');
        expect(wrapper.find('.programDetails__padtop36').at(2).find('a').text()).toBe('Cancel membership');

        expect(wrapper.find('.programDetails__padtop36').at(0).find('a').prop('href')).toEqual('/gus/sdc/profileinfo/card');
        expect(wrapper.find('.programDetails__padtop36').at(1).find('a').prop('href')).toEqual('/membership/rewards-plus#/sku');

        wrapper.find('.programDetails__padtop36').at(0).find('a').simulate('click', {
            stopPropagation: () => { },
            nativeEvent: { stopImmediatePropagation: () => { } }
        });
        wrapper.find('.programDetails__padtop36').at(1).find('a').simulate('click', {
            stopPropagation: () => { },
            nativeEvent: { stopImmediatePropagation: () => { } }
        });
        wrapper.find('.programDetails__padtop36').at(2).find('a').simulate('click', {
            stopPropagation: () => { },
            nativeEvent: { stopImmediatePropagation: () => { } }
        });
    });

    it('find out CancelMembership Component', () => {
        const wrapper = setup();
        const newProps = Object.assign({}, wrapper.props(), defaultProps);
        wrapper.setProps(newProps);

        expect(wrapper.find(CancelMembership).length).toBe(1);
        // expect(wrapper.find('.dashboard__dashboardCont').find(BenefitsTable).length).toBe(1);
        // expect(wrapper.find('.dashboard__dashboardCont').find(PieChart).length).toBe(1);
    });

    it('should call mapDispatchtoProps', () => {
        const dispatch = jest.fn();
        const dispatchToProps = mapDispatchToProps(dispatch);
        dispatchToProps.toggleCancelMembership();
        dispatchToProps.toggleDrawer();
        dispatchToProps.linkTrack();
        expect(dispatch).toHaveBeenCalled();
    });

    // it('printing or debugging the wrapper instance', () => {
    //     const wrapper = setup();
    //     const newProps = Object.assign({}, wrapper.props(), defaultProps);
    //     wrapper.setProps(newProps);
    //     console.log(wrapper.instance());
    //     console.log(wrapper.debug());
    // });
});
