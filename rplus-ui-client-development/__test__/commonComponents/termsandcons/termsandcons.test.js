/* eslint-disable no-undef */
import React from 'react';
import { shallow, mount } from 'enzyme';
import TermsandConditions, { mapDispatchToProps } from '../../../../src/client/commonComponents/termsandcons/termsandcons';
import { applyMiddleware, createStore, combineReducers } from 'redux';
import { intlReducer, Provider } from 'react-intl-redux';
import { atcReducer, atlReducer, bopisReducer } from '@euf/cc-ui-components/src/cart';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';
import { initialState } from '../../plusBenefits/initialStatePlusBenefits';
import renderer from 'react-test-renderer';

describe('<TermsandConditions />', () => {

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
        staticConstants: {
            tandCLink: 'https://www.staples.com/hc',
            allTandClink: 'https://www.staples.com/hc?id=38ccfecb-062d-4a47-b68c-b5e8605797a6',
            priceMatchPremiumTandCLink: '/gms/sba/termsandconditions/priceMatchPremium',
            premiumTandCLink: '/gms/sba/termsandconditions/premium'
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

        }
    };

    const Component = () => (
        <Provider store={store}><TermsandConditions {...defaultProps} /></Provider>
    );

    it('renders without crashing', () => {
        expect(shallow(<Component />)).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<Component />).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('find out container with termscondCont class name', () => {
        expect(shallow(<Component />).find('.termscondCont')).toBeDefined();
    });

    it('matches span elements render correct text', () => {
        const wrapper = mount(<Component />);
        expect(wrapper.find('.termsandcons__heading').text()).toContain('Staples® Plus Program Terms and Conditions');
        wrapper.unmount();
    });

    it('should render terms and conditions links for full details and should work click & keyDown func properly', () => {
        const wrapper = mount(<Component />);
        expect(wrapper.find('.termsandcons__readMore').text()).toContain('...  Read more');

        // click func
        wrapper.find('.termsandcons__readMore').simulate('click');

        // Readmore should have gone away; anchors should now be present
        expect(wrapper.find('.termsandcons__readMore').exists()).toBe(false);

        expect(wrapper.find('a').length).toBe(2);

        expect(wrapper.find('a').at(0).text()).toBe(' Terms and Conditions');
        wrapper.find('a').at(0).simulate('click', { stopPropagation: () => { } });

        expect(wrapper.find('a').at(1).text()).toBe('See all terms and conditions');
        wrapper.find('a').at(1).simulate('click', { stopPropagation: () => { } });

        wrapper.unmount();
        wrapper.mount();
        expect(wrapper.find('.termsandcons__readMore').exists()).toBe(true);
        // keyDown func
        wrapper.find('.termsandcons__readMore').simulate('keyUp', { keyCode: 13, key: 'Enter' });
        expect(wrapper.find('.termsandcons__readMore').exists()).toBe(false);

        wrapper.unmount();
    });

    it('should call mapDispatchtoProps', () => {
        const dispatch = jest.fn();
        const dispatchToProps = mapDispatchToProps(dispatch);
        dispatchToProps.linkTrack();
        expect(dispatch).toHaveBeenCalled();
    });
});