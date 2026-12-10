/* eslint-disable no-undef */
import React from 'react';
import { atcReducer, atlReducer, bopisReducer } from '@euf/';
import DatePickerBenefits from '../../../../src/client/commonComponents/datePicker/datePicker';
import { applyMiddleware, createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import headerReducer from '@euf/ele-hf/lib/redux/reducers';
import { intlReducer, Provider } from 'react-intl-redux';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';
import renderer from 'react-test-renderer';

describe('<DatePickerBenefits />', () => {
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
    //     membershipDetails: {
    //         joinDate: 'Mon Nov 05 16:06:43 EST 2018',
    //         membershipType: 'REWARDSPLUS',
    //         membershipStatus: 'OPTIMISTICALLY_ENROLLED',
    //         rewardsId: '3251540955',
    //         subscriptionType: 'PAID',
    //         currentTermStartDate: 'Fri Jun 12 04:47:12 EDT 2020',
    //         currentTermEndDate: 'Sat Jun 12 04:47:12 EDT 2021',
    //         membershipId: 'a4422a24-bfb1-469c-aba8-375f5307e605',
    //         autoRenewIndicator: true
    //     }
    // }

    /**
     * Factory function to create a shallowWrapper for the DatePickerBenefits component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    // const setup = (props = {}, state = null) => {
    //     return mount(shallow(<Provider store={store}><DatePickerBenefits /></Provider>).get(0));
    // }

    // it('renders without crashing', () => {
    //     const wrapper = setup();
    //     expect(wrapper).toBeDefined();
    // });

    it('renders correctly', () => {
        const tree = renderer.create(<Provider store={store}><DatePickerBenefits /></Provider>).toJSON;
        expect(tree).toMatchSnapshot();
    });

    // it('printing or debugging the wrapper instance', () => {
    //     const wrapper = setup();
    //     const newProps = Object.assign({}, wrapper.props(), defaultProps);
    //     wrapper.setProps(newProps);
    //     console.log(wrapper.instance());
    //     console.log(wrapper.find('DatePickerBenefits').debug());
    // });
});
