/* eslint-disable no-undef */
import React from 'react';
import { shallow } from 'enzyme';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';
import { atcReducer, atlReducer, bopisReducer } from '@euf/cc-ui-components/src/cart';
import CancelMembershipSuccess, { mapDispatchToProps } from '../../../../src/client/commonComponents/programDetails/cancelMembershipSuccess';
import { applyMiddleware, createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import headerReducer from '@euf/ele-hf/lib/redux/reducers';
import { intlReducer, Provider } from 'react-intl-redux';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';
import renderer from 'react-test-renderer';

describe('<CancelMembershipSuccess />', () => {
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

    const defaultProps = {
        cancelMemSuccess: {
            status: 'success',
            membership: {
                membershipId: '19ee2dfc-4cf0-4081-9565-60bf8ea251e1',
                membershipProgramTypeCode: 'REWARDSPLUS',
                owner: {
                    rewardsId: '3606005092',
                    wcsUserId: '30000287201',
                    userId: '30000287201'
                },
                beneficiaries: [
                    {
                        rewardsId: '3606005092',
                        wcsUserId: '30000287201',
                        userId: '30000287201'
                    }
                ],
                activeIndicator: false,
                status: 'NOT_A_MEMBER',
                autoRenewIndicator: true,
                createDate: '2020-03-24T13:36:25.422+0000',
                startDate: '2020-03-24T13:36:25.213+0000',
                memberSinceDate: '2020-03-24T13:36:25.213+0000',
                expirationDate: '2021-07-21T13:34:57.550+0000',
                endDate: '2020-07-27T09:32:37.767+0000',
                lastModifiedDate: '2020-07-27T09:32:37.767+0000',
                mostRecentPaidTermStartDate: '2020-07-21T13:34:57.550+0000',
                firstPaidTermStartDate: '2020-03-24T13:36:25.213+0000',
                mostRecentRejoinTermStartDate: '2020-07-21T13:34:57.634+0000',
                membershipSubscriptionType: 'PAID',
                membershipSubscriptions: [
                    {
                        subscriptionId: 'ad246a85-1810-446a-80ac-15f459f79af3',
                        createDate: '2020-03-24T13:36:25.422+0000',
                        membershipSubscriptionType: 'PAID',
                        subscriptionStatus: 'INACTIVE',
                        awaitingConfirmation: true,
                        inactivationFullRefundRequested: true,
                        inactivationSuggestedRefundPercentage: '100',
                        cancellationReason: 'Dissatisfied with product selection',
                        activationDate: '2020-03-24T13:36:25.422+0000',
                        activationReason: 'ENTRY',
                        membershipDuration: 1,
                        membershipDurationUnit: 'YEAR',
                        orderNumber: '9720719414',
                        finalPaidPrice: 49,
                        cartId: '5662ef11-6dd4-11ea-bca3-005056b46df9',
                        skuTenant: 'StaplesDotCom',
                        sku: '2400385',
                        creatorType: 'ONLINE',
                        inactivationChannelType: 'BATCH',
                        inactivationUser: 'BATCH',
                        inActivationReason: 'MEMBERSHIP_CANCELED',
                        inActivationDate: '2020-03-24T13:46:21.706+0000',
                        inActivationNote: 'MEMBERSHIP_CANCELED',
                        termStartDate: '2020-03-24T13:36:25.213+0000',
                        termEndDate: '2021-03-24T13:36:25.213+0000',
                        subscriptionCreationReason: 'PURCHASE',
                        type: 'Subscription'
                    },
                    {
                        subscriptionId: 'f8a6a978-df38-4de9-9142-1d9c46cb2e1e',
                        createDate: '2020-04-24T07:15:27.046+0000',
                        membershipSubscriptionType: 'PAID',
                        subscriptionStatus: 'INACTIVE',
                        awaitingConfirmation: true,
                        inactivationFullRefundRequested: true,
                        inactivationSuggestedRefundPercentage: '100',
                        cancellationReason: '.',
                        activationDate: '2020-04-24T07:15:27.046+0000',
                        activationReason: 'ENTRY',
                        membershipDuration: 1,
                        membershipDurationUnit: 'YEAR',
                        orderNumber: '9100002371',
                        finalPaidPrice: 49,
                        skuTenant: 'StaplesDotCom',
                        sku: '2400385',
                        creatorType: 'REP',
                        creatorIdentifier: 'ABC',
                        inactivationChannelType: 'BATCH',
                        inactivationUser: 'BATCH',
                        inActivationReason: 'MEMBERSHIP_CANCELED',
                        inActivationDate: '2020-06-11T06:36:31.475+0000',
                        inActivationNote: 'MEMBERSHIP_CANCELED',
                        termStartDate: '2020-04-24T07:15:26.982+0000',
                        termEndDate: '2021-04-24T07:15:26.982+0000',
                        subscriptionCreationReason: 'PURCHASE',
                        type: 'Subscription'
                    },
                    {
                        subscriptionId: 'ad9d7a60-2f57-4d1b-aa18-ad6947afe10f',
                        createDate: '2020-06-12T09:24:06.407+0000',
                        membershipSubscriptionType: 'PAID',
                        subscriptionStatus: 'INACTIVE',
                        awaitingConfirmation: true,
                        inactivationFullRefundRequested: true,
                        inactivationSuggestedRefundPercentage: '100',
                        cancellationReason: 'Don\'t purchase enough to justify the fee',
                        activationDate: '2020-06-12T09:24:06.407+0000',
                        activationReason: 'ENTRY',
                        membershipDuration: 1,
                        membershipDurationUnit: 'YEAR',
                        orderNumber: '9900004581',
                        finalPaidPrice: 49,
                        cartId: 'c6489afe-6dd5-11ea-bca3-005056b46df9',
                        skuTenant: 'StaplesDotCom',
                        sku: '2400385',
                        creatorType: 'ONLINE',
                        inactivationChannelType: 'BATCH',
                        inactivationUser: 'BATCH',
                        inActivationReason: 'MEMBERSHIP_CANCELED',
                        inActivationDate: '2020-06-12T10:45:26.982+0000',
                        inActivationNote: 'MEMBERSHIP_CANCELED',
                        termStartDate: '2020-06-12T09:24:06.164+0000',
                        termEndDate: '2021-06-12T09:24:06.164+0000',
                        subscriptionCreationReason: 'PURCHASE',
                        type: 'Subscription'
                    },
                    {
                        subscriptionId: 'ce41a3ef-af2e-4fd4-868d-d1922f9ca0e6',
                        createDate: '2020-07-21T13:34:57.634+0000',
                        membershipSubscriptionType: 'PAID',
                        subscriptionStatus: 'INACTIVE',
                        awaitingConfirmation: true,
                        inactivationFullRefundRequested: true,
                        inactivationSuggestedRefundPercentage: '100',
                        cancellationReason: 'I changed my mind',
                        activationDate: '2020-07-21T13:34:57.634+0000',
                        activationReason: 'ENTRY',
                        membershipDuration: 1,
                        membershipDurationUnit: 'YEAR',
                        orderNumber: '9720788902',
                        finalPaidPrice: 49,
                        cartId: 'd6d572aa-cb56-11ea-b106-005056b46df9',
                        skuTenant: 'StaplesDotCom',
                        sku: '2400385',
                        creatorType: 'ONLINE',
                        inactivationChannelType: 'BATCH',
                        inactivationUser: 'BATCH',
                        inActivationReason: 'MEMBERSHIP_CANCELED',
                        inActivationDate: '2020-07-27T09:32:37.767+0000',
                        inActivationNote: 'MEMBERSHIP_CANCELED',
                        termStartDate: '2020-07-21T13:34:57.550+0000',
                        termEndDate: '2021-07-21T13:34:57.550+0000',
                        subscriptionCreationReason: 'PURCHASE',
                        type: 'Subscription'
                    }
                ],
                currentTermStartDate: '2020-07-21T13:34:57.550+0000',
                currentTermEndDate: '2021-07-21T13:34:57.550+0000',
                id: '19ee2dfc-4cf0-4081-9565-60bf8ea251e1',
                type: 'Membership',
                version: '4.0.0',
                cancellationReason: 'I changed my mind'
            }
        },
        cnclMbrshpScssModal: false,
        staticConstants: {
            'cancelMembershipSuccess': {
                'confirmationMes': 'You will receive an email confirming your cancellation and any associated refund if applicable.',
                'reactivationMesNo': '1-855-815-5390',
                'fullStop': '.',
                'close': 'Close'
            }
        }
    };

    /**
     * Factory function to create a shallowWrapper for the CancelMembershipSuccess component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    // eslint-disable-next-line no-unused-vars
    const setup = (props = {}, state = null) =>
        //return shallow(<Provider store={store}><CancelMembershipSuccess {...defaultProps} /></Provider>);
        shallow(<CancelMembershipSuccess store={store} {...defaultProps} />).dive().dive();


    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<Provider store={store}><CancelMembershipSuccess /></Provider>).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('check method calls closeModal', () => {
        const wrapper = setup();

        jest.spyOn(wrapper.instance(), 'closeModal')
            .mockImplementation(() => {});
    });

    it('find out Modal and Button Components', () => {
        const wrapper = setup();
        const newProps = Object.assign({}, wrapper.props(), defaultProps);
        wrapper.setProps(newProps);

        expect(wrapper.find('.cancelMembershipSuccess__cnclMbrshpSuccess').find(Modal).length).toBe(1);
        expect(wrapper.find('.cancelMembershipSuccess__btn_close').find(Button).length).toBe(1);
    });

    it('call closeModal method on clicking button', () => {
        const wrapper = setup();
        wrapper.find(Button).simulate('click');
    });

    it('should call mapDispatchtoProps', () => {
        const dispatch = jest.fn();
        const dispatchToProps = mapDispatchToProps(dispatch);
        dispatchToProps.toggleCnclMbrshpscss();
        expect(dispatch).toHaveBeenCalled();
    });

    it('printing or debugging the wrapper instance', () => {
        const wrapper = setup();
        const newProps = Object.assign({}, wrapper.props(), defaultProps);
        wrapper.setProps(newProps);
        console.log(wrapper.instance());
        console.log(wrapper.debug());
    });
});
