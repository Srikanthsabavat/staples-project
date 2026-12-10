/* eslint-disable no-undef */
import React from 'react';
import { shallow, mount } from 'enzyme';
import configureMockStore from 'redux-mock-store';
import Home from '../../../../src/client/plusBenefits/components/Home';
import TermsandConditions from '../../../../src/client/commonComponents/termsandcons/termsandcons';
import NonMemberDashboard from '../../../../src/client/commonComponents/dashboard/nonMemberDashboard';
import FeaturedBenefits from '../../../../src/client/commonComponents/featuredBenefits/featuredBenefits';
// import CustomPickCarousel from "../../../../src/client/commonComponents/carousel/carousel"
import { applyMiddleware, createStore, combineReducers } from 'redux';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import { intlReducer, Provider } from 'react-intl-redux';
import { atcReducer, atlReducer, bopisReducer } from '@euf/cc-ui-components/src/cart';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';
import { initialState } from '../initialStatePlusBenefits';

const cartState = Object.assign({}, { atcState: atcReducer }, { atlState: atlReducer }, { bopisState: bopisReducer });
const allReducers = Object.assign({},
    { intl: intlReducer },
    cartState,
    plusBenefitsState,
    { siteVariables: siteVariablesReducer });
const store = createStore(combineReducers(allReducers), initialState,
    composeWithDevTools(applyMiddleware(thunkMiddleware)));

const defaultProps = {
    staticConstants: {
        cancelMembershipNotification: {
            'message': 'You currently do not have a Staples Plus membership.'
        },
        featureBenefits: {
            'heading': 'Featured membership benefits',
            'benefits': [
                {
                    'title': 'Free, fast delivery, no minimum',
                    'content': 'For orders purchased on Staples.com or by phone at 1\u2011800\u2011333\u20113330',
                    'link': '/?icid=SP:BENEFITSPAGE:20180724',
                    'icon': 'mkt_delivery',
                    'addInfoLink': 'Shop now',
                    'analyticsLinkName': 'freeNextDay',
                    'adaLabel': 'Shop now on Staples home page'
                },
                {
                    'title': '$37.99 paper every day',
                    'content': 'Members receive Staples® multiuse paper, 8 ½” x 11”, 8-ream case for only $37.99 every day. Online only. Valid on item #1149611. Limit 3 per month.',
                    'link': '/Staples-Multiuse-Copy-Paper-8-1-2-x-11-8-Ream-Case/product_1149611?icid=SP:BENEFITSPAGE:20180724',
                    'icon': 'mkt_paper',
                    'addInfoLink': 'Shop now',
                    'analyticsLinkName': 'paperDeal',
                    'adaLabel': 'Shop case paper now'
                },
                {
                    'title': '10% Back in Rewards',
                    'content': 'on all ink & toner purchases. Every day. No limits.',
                    'link': '/Ink-Toner-Finder/cat_SC43?icid=SP:BENEFITSPAGE:20180724',
                    'icon': 'mkt_pricing',
                    'addInfoLink': 'Shop now',
                    'analyticsLinkName': '10%backRewards',
                    'adaLabel': 'Shop ink & toner now'
                },
                {
                    'title': 'Guaranteed lowest prices on your 5 favorites',
                    'content': 'Choose 5 custom picks and we’ll beat any competitor price, guaranteed. How? We price check daily. So you don’t have to.',
                    'link': '/membership/rewards-plus#/sku',
                    'icon': 'mkt_pick_5',
                    'addInfoLink': 'Select now',
                    'analyticsLinkName': 'lowestPriceon5Favorites',
                    'adaLabel': 'Select your custom picks now'
                },
                {
                    'title': 'Business Exclusive Pricing',
                    'content': 'Save on 45,000 essentials in store and online every time you shop.',
                    'link': '/deals/Exclusive-Business-Savings/BI1435577?icid=BEP:SKUBADGE:20170523',
                    'icon': 'mkt_pricing',
                    'addInfoLink': 'Shop now',
                    'analyticsLinkName': 'businessExclusivePricing',
                    'adaLabel': 'Shop Business Exclusive Priced items now'
                },
                {
                    'title': '$2 Back in Rewards',
                    'content': 'for each recycled ink cartridge. Limit 20 per month, minimum purchase required.',
                    'link': '/grs/rewards/programoverview',
                    'icon': 'mkt_recycling',
                    'addInfoLink': 'Learn more',
                    'analyticsLinkName': '$2backRewards',
                    'adaLabel': 'Learn more about getting $2 back in rewards'
                }
            ]
        },
        termsandConditions: {
            'tandCLink': 'https://www.staples.com/hc',
            'allTandClink': 'https://www.staples.com/hc?id=38ccfecb-062d-4a47-b68c-b5e8605797a6'
        }
    },
    membershipInfo: {
        joinDate: 'Mon Nov 05 16:06:43 EST 2018',
        membershipType: 'REWARDSPLUS',
        membershipStatus: 'OPTIMISTICALLY_ENROLLED',
        rewardsId: '32515 40955',
        subscriptionType: 'PAID',
        currentTermStartDate: 'Fri Jun 12 04:47:12 EDT 2020',
        currentTermEndDate: 'Sat Jun 12 04:47:12 EDT 2021',
        membershipId: 'a4422a24-bfb1-469c-aba8-375f5307e605',
        autoRenewIndicator: true
    },
    programInfo: {
        membership: {
            joinDate: 'Mon Nov 05 16:06:43 EST 2018',
            membershipType: 'REWARDSPLUS',
            membershipStatus: 'OPTIMISTICALLY_ENROLLED',
            rewardsId: '32515 40955',
            subscriptionType: 'PAID',
            currentTermStartDate: 'Fri Jun 12 04:47:12 EDT 2020',
            currentTermEndDate: 'Sat Jun 12 04:47:12 EDT 2021',
            membershipId: 'a4422a24-bfb1-469c-aba8-375f5307e605',
            autoRenewIndicator: true
        },
        savings: [
            {
                type: 'LTS',
                amount: '1667.56'
            }
        ],
        benefits: [
            {
                type: 'Free Next day delivery type',
                title: 'Free Next day delivery Title',
                description: 'Free Next day delivery description',
                precedence: '1'
            },
            {
                type: 'Paper Benefits type',
                title: 'Paper Benefits Title',
                description: 'Paper Benefits description',
                precedence: '2'
            },
            {
                type: 'Rewards type',
                title: 'Rewards Title',
                description: 'Rewards description',
                precedence: '2'
            },
            {
                type: 'Low price type',
                title: 'Low price Title',
                description: 'Low price description',
                precedence: '2'
            },
            {
                type: 'Business Exclusive Pricing type',
                title: 'Business Exclusive Pricing Title',
                description: 'Business Exclusive Pricing description',
                precedence: '2'
            }
        ]
    },
    cnclMbrshpNotify: false,
    savings: [
        {
            type: 'LTS',
            amount: '1667.56'
        }
    ]
};

/**
 * Factory function to create a shallowWrapper for the Home component
 * @function setup
 * @param {Object} store - component store for this setup
 * @param {Object} props - component props specific to this setup
 * @param {any} state - initial state for this setup
 * @returns {shallowWrapper}
 */
// eslint-disable-next-line no-unused-vars
const setup = (props = {}, state = null) => shallow(<Provider store={store}><Home {...defaultProps} /></Provider>);

describe('PlusBenefits page <Home />', () => {

    it('should render without crash', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('should not crash with bad data', () => {
        const fakeData = configureMockStore({});
        const wrapper = setup(fakeData);
        expect(wrapper).toBeDefined();
    });

    // it('should call mapDispatchtoProps', () => {
    //     const mockData = {
    //         fromDate: "",
    //         toDate: ""
    //     }
    //     const dispatch = jest.fn();
    //     const dispatchToProps = mapDispatchToProps(dispatch);
    //     dispatchToProps.membershipYearDetails(mockData);
    //     expect(dispatch).toHaveBeenCalledTimes(2);
    // });

    it('find out container with dashCont class name', () => {
        const wrapper = setup();
        expect(wrapper.find('.plusbenefits')).toBeDefined();
        expect(wrapper.find('.dashCont')).toBeDefined();
    });

    it('able to find React child Components when props are valid', () => {
        const wrapper = mount(setup().get(0));

        expect(wrapper.find('.Home__plusbenefits').find(FeaturedBenefits).length).toBe(1);
        // expect(wrapper.find('.Home__plusbenefits').find(CustomPickCarousel).length).toBe(1);
        expect(wrapper.find('.Home__plusbenefits').find(TermsandConditions).length).toBe(1);

        const obj = Object.assign({}, wrapper.props(), defaultProps);
        wrapper.setProps(obj);
        // expect(wrapper.find('.Home__dashCont').find(ProgramDetails).length).toBe(1);
        // expect(wrapper.find('.Home__dashCont').find(Dashboard).length).toBe(1);
        // expect(wrapper.find('.Home__plusbenefits').find(BenefitsNavBar).length).toBe(1);

        // NonMembership Dashboard would be displayed if membership props are null or undefined
        // expect(wrapper.find('.Home__dashCont').find(NonMemberDashboard).length).toBe(0);

        expect(wrapper.find('._joinBlockClassNames').exists())
            .toBeFalsy();
    });

    it('displays NonMembership Dashboard when membership is expired or not active', () => {
        const wrapper = mount(setup().get(0));
        const obj = Object.assign({}, wrapper.props(), { programInfo: {} });
        wrapper.setProps(obj);
        expect(wrapper.find('.Home__dashCont').find(NonMemberDashboard).length).toBe(1);
    });
});
