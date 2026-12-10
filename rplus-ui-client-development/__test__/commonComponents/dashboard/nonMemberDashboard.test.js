/* eslint-disable no-undef */
import React from 'react';
import { shallow } from 'enzyme';
import { atcReducer, atlReducer, bopisReducer } from '@euf/cc-ui-components/src/cart';
import NonMemberDashboard from '../../../../src/client/commonComponents/dashboard/nonMemberDashboard';
import { applyMiddleware, createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import headerReducer from '@euf/ele-hf/lib/redux/reducers';
import { intlReducer, Provider } from 'react-intl-redux';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';
import renderer from 'react-test-renderer';

describe('<NonMemberDashboard />', () => {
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
        staticConstants: {
            'dashboard': {
                'disclaimer': '* Your membership savings in the timeframe selected.',
                'disclaimer1': '† Your total membership savings since first enrollment.',
                'heading': 'Savings dashboard',
                'dashboardEmpty': 'Oh no! It looks like this dashboard is empty.',
                'buildDashboard': 'Learn how you can build this dashboard with a Staples membership.',
                'learnMore': 'Learn more'
            }
        }
    };

    /**
     * Factory function to create a shallowWrapper for the NonMemberDashboard component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    // eslint-disable-next-line no-unused-vars
    const setup = (props = {}, state = null) =>
        //return shallow(<Provider store={store}><NonMemberDashboard {...defaultProps} /></Provider>);
        shallow(<NonMemberDashboard store={store} {...defaultProps} />).dive();


    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<Provider store={store}><NonMemberDashboard /></Provider>).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('find out container with dashboardContNonMmeber class', () => {
        const wrapper = setup();
        expect(wrapper.find('.dashboard__dashboardContNonMmeber')).toBeDefined();
    });
});
