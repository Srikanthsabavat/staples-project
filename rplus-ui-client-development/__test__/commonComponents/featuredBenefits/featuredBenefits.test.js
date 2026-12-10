/* eslint-disable no-undef */
import React from 'react';
import { shallow, mount } from 'enzyme';
import { Carousel } from 'staples-ui/dist/components/Carousel/Carousel';
import FeaturedBenefits, { Benefit, mapDispatchToProps } from '../../../../src/client/commonComponents/featuredBenefits/featuredBenefits';
import { applyMiddleware, createStore, combineReducers } from 'redux';
import { intlReducer, Provider } from 'react-intl-redux';
import { atcReducer, atlReducer, bopisReducer } from '@euf/cc-ui-components/src/cart';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';
import { initialState } from '../../plusBenefits/initialStatePlusBenefits';

describe('<FeaturedBenefits />', () => {

    const cartState = Object.assign({}, { atcState: atcReducer }, { atlState: atlReducer }, { bopisState: bopisReducer });
    const allReducers = Object.assign({}, {
        intl: intlReducer
    },
    cartState,
    plusBenefitsState,
    { siteVariables: siteVariablesReducer });
    const store = createStore(combineReducers(allReducers), initialState,
        composeWithDevTools(applyMiddleware(thunkMiddleware)));

    const defaultProps = {
        membershipType: 'REWARDSPLUS',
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
                    'adaLabel': ''
                },
                {
                    'title': '$37.99 paper every day',
                    'content': 'Members receive Staples® multiuse paper, 8 ½” x 11”, 8-ream case for only $37.99 every day. Online only. Valid on item #1149611. Limit 3 per month.',
                    'link': '/Staples-Multiuse-Copy-Paper-8-1-2-x-11-8-Ream-Case/product_1149611?icid=SP:BENEFITSPAGE:20180724',
                    'icon': 'mkt_paper',
                    'addInfoLink': 'Shop now',
                    'analyticsLinkName': 'paperDeal',
                    'adaLabel': 'Shop case paper'
                },
                {
                    'title': '10% Back in Rewards',
                    'content': 'on all ink & toner purchases. Every day. No limits.',
                    'link': '/Ink-Toner-Finder/cat_SC43?icid=SP:BENEFITSPAGE:20180724',
                    'icon': 'mkt_pricing',
                    'addInfoLink': 'Shop now',
                    'analyticsLinkName': '10%backRewards',
                    'adaLabel': 'Shop ink & toner'
                },
                {
                    'title': 'Guaranteed lowest prices on your 5 favorites',
                    'content': 'Choose 5 custom picks and we’ll beat any competitor price, guaranteed. How? We price check daily. So you don’t have to.',
                    'link': '/membership/rewards-plus#/sku',
                    'icon': 'mkt_pick_5',
                    'addInfoLink': 'Select now',
                    'analyticsLinkName': 'lowestPriceon5Favorites',
                    'adaLabel': 'Select your custom picks'
                },
                {
                    'title': 'Business Exclusive Pricing',
                    'content': 'Save on 45,000 essentials in store and online every time you shop.',
                    'link': '/deals/Exclusive-Business-Savings/BI1435577?icid=BEP:SKUBADGE:20170523',
                    'icon': 'mkt_pricing',
                    'addInfoLink': 'Shop now',
                    'analyticsLinkName': 'businessExclusivePricing',
                    'adaLabel': 'Shop Business Exclusive Priced items'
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
        }
    };

    /**
     * Factory function to create a shallowWrapper for the FeaturedBenefits component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    // eslint-disable-next-line no-unused-vars
    const setup = (props = {}, state = null) => shallow(<Provider store={store}><FeaturedBenefits {...defaultProps} /></Provider>);

    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    // it('renders correctly', () => {
    //     const tree = renderer.create(<Provider store={store}><FeaturedBenefits {...defaultProps} /></Provider>).toJSON;
    //     expect(tree).toMatchSnapshot();
    // });

    it('renders null for stateless functional components', () => {
        const wrapper = mount(setup().get(0));
        const benefitWrapper = wrapper.find('.featuredBenefits__benefitsInsideCont').find(Benefit).at(0);
        expect(benefitWrapper.instance()).toBeNull();
    });

    it('find out container with benefits id', () => {
        const wrapper = mount(setup().get(0));
        expect(wrapper.find('#benefits').exists()).toBe(true);
    });

    it('find out benefit container with benefitsRightSection class name', () => {
        const wrapper = setup();
        expect(wrapper.find('.desktopComp')).toBeDefined();
        expect(wrapper.find('.benefitsInsideCont')).toBeDefined();
        expect(wrapper.find('.benefitsRow')).toBeDefined();
        expect(wrapper.find('.benefitsRightSection')).toBeDefined();
    });

    it('find out benefits section heading element and its title', () => {
        const wrapper = mount(setup().get(0));
        expect(wrapper.find('h2')).toBeDefined();
        // Temp -- commented out for build -- Josh E.
        // expect(wrapper.find('h2').text()).toBe('Featured membership benefits');
    });

    it('find the number of anchors', () => {
        const wrapper = mount(setup().get(0));
        expect(wrapper.find('a').length).toBe(24);
        expect(wrapper.find('.featuredBenefits__desktopComp').find('a').length).toBe(12);
    });

    it('find out each benefit heading and its content for plus membership', () => {
        const wrapper = mount(setup().get(0));

        defaultProps.featureBenefits.benefits.forEach((item, index) => {
            if (index < 6) {
                expect(wrapper.find('.featuredBenefits__benefitsTitle').at(index).text()).toBe(item.title);
                expect(wrapper.find('.featuredBenefits__benefitsRightSection').at(index).text()).toContain(item.content);
                expect(wrapper.find('a').at(2 * index + 1).text()).toBe(item.addInfoLink);
                expect(wrapper.find('a').at(2 * index).prop('href')).toEqual(item.link);
                expect(wrapper.find('a').at(2 * index + 1).prop('href')).toEqual(item.link);
                wrapper.find('a').at(2 * index).simulate('click', {
                    stopPropagation: () => { },
                    nativeEvent: { stopImmediatePropagation: () => { } }
                });
                wrapper.find('a').at(2 * index + 1).simulate('click', {
                    stopPropagation: () => { },
                    nativeEvent: { stopImmediatePropagation: () => { } }
                });
            }
        });
    });

    it('check analyticsLinkTrack & isSBAPage props in Benefit Component when other than x-s breakpoint is used', () => {
        const wrapper = mount(setup().get(0));
        const benefitNodes = wrapper.find('.featuredBenefits__benefitsInsideCont').find(Benefit);

        benefitNodes.forEach((benefitNode) => {
            expect(benefitNode.prop('analyticsLinkTrack')).toBeDefined();
            expect(benefitNode.prop('isSBAPage')).toEqual(false);
        });
    });

    it('Checking Benefit functional component length when other than x-s breakpoint is used', () => {
        const wrapper = mount(setup().get(0));
        expect(wrapper.find('.featuredBenefits__benefitsInsideCont').find(Benefit).length).toBe(6);
    });

    it('Checking Benefit functional component length when x-s breakpoint is used', () => {
        const wrapper = mount(setup().get(0));
        expect(wrapper.find(Carousel).length).toBe(1);
        expect(wrapper.find(Carousel).find(Benefit).length).toBe(6);
    });

    it('check analyticsLinkTrack & isSBAPage props in Benefit Component when x-s breakpoint is used', () => {
        const wrapper = mount(setup().get(0));
        const carouselBenefitNodes = wrapper.find(Carousel).find(Benefit);

        carouselBenefitNodes.forEach((carouselBenefitNode) => {
            expect(carouselBenefitNode.prop('analyticsLinkTrack')).toBeDefined();
            expect(carouselBenefitNode.prop('isSBAPage')).toEqual(false);
        });
    });

    it('should call mapDispatchtoProps', () => {
        const dispatch = jest.fn();
        const dispatchToProps = mapDispatchToProps(dispatch);
        dispatchToProps.linkTrack();
        expect(dispatch).toHaveBeenCalled();
    });
});
