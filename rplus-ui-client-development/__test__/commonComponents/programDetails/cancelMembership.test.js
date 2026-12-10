/* eslint-disable no-undef */
import React from 'react';
import { shallow, mount } from 'enzyme';
import { Field, reducer as formReducer } from 'redux-form';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { atcReducer, atlReducer, bopisReducer } from '@euf/cc-ui-components/src/cart';
import CancelMembership, { mapDispatchToProps } from '../../../../src/client/commonComponents/programDetails/cancelMembership';
import { applyMiddleware, createStore, combineReducers } from 'redux';
import headerReducer from '@euf/ele-hf/lib/redux/reducers';
import { intlReducer, Provider } from 'react-intl-redux';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from '@redux-devtools/extension';
import { siteVariablesReducer } from '@ecuf/common/lib/redux/reducers';
import plusBenefitsState from '../../../../src/client/plusBenefits/redux/reducers';
import renderer from 'react-test-renderer';

describe('<CancelMembership />', () => {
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
    //     isCancelMembershipModalOpen: true,
    // }

    /**
     * Factory function to create a shallowWrapper for the CancelMembership component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    // eslint-disable-next-line no-unused-vars
    const setup = (props = {}, state = null) => mount(shallow(<Provider store={store}><CancelMembership /></Provider>).get(0));

    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<Provider store={store}><CancelMembership /></Provider>).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('check method calls analyticsLinkTrack, closeModal, closeCancelOverlay and endBenefitsHandler', () => {
        const wrapper = setup();
        const cancelMembershipWrapper = wrapper.find('CancelMembership');

        jest.spyOn(cancelMembershipWrapper.instance(), 'analyticsLinkTrack')
            .mockImplementation(() => { });

        jest.spyOn(cancelMembershipWrapper.instance(), 'closeModal')
            .mockImplementation(() => { });

        jest.spyOn(cancelMembershipWrapper.instance(), 'closeCancelOverlay')
            .mockImplementation(() => { });

        jest.spyOn(cancelMembershipWrapper.instance(), 'endBenefitsHandler')
            .mockImplementation(() => { });
    });

    it('find out container with h2 element', () => {
        const wrapper = setup();
        const container = wrapper.find('CancelMembership').find('.cancelMembership__cnclMemship')
            .find('Modal').find('.cancelMembership__calc_scroll_container');

        expect(container.find('h2').exists()).toBe(true);
        expect(container.find('ul').exists()).toBe(true);
        expect(container.find('ul').find('li').length).toBe(3);
    });

    it('find out Field, Buttons and CancelMembershipSuccess Components', () => {
        const wrapper = setup();


        const cancelMembershipWrapper = wrapper.find('CancelMembership').find('.cancelMembership__cnclMemship')
            .find('Modal').find('.cancelMembership__calc_scroll_container');

        expect(cancelMembershipWrapper.find('.cancelMembership__tellUsContainer').find(Field).length).toBe(6);
        expect(cancelMembershipWrapper.find('.cancelMembership__add_textArea').find(Field).length).toBe(1);
        expect(cancelMembershipWrapper.find('.cancelMembership__button_allign').find(Button).length).toBe(2);

        // const dummyProps = {
        //     isCancelMembershipModalOpen: false,
        // }
        // const newProps = Object.assign({}, wrapper.props(), dummyProps)
        // wrapper.setProps(newProps);
        // console.log(wrapper.find('CancelMembership').debug());
        // expect(wrapper.find(CancelMembershipSuccess).length).toBe(1);
    });

    it('should call mapDispatchtoProps', () => {
        const dispatch = jest.fn();
        const dispatchToProps = mapDispatchToProps(dispatch);
        dispatchToProps.cancelMembershipReason();
        dispatchToProps.toggleCancelMembership();
        dispatchToProps.toggleCancelMembershipNotify();
        dispatchToProps.linkTrack();
        expect(dispatch).toHaveBeenCalled();
    });

    // it('printing or debugging the wrapper instance', () => {
    //     const wrapper = setup();
    //     const newProps = Object.assign({}, wrapper.props(), defaultProps);
    //     wrapper.setProps(newProps);
    //     console.log(wrapper.find('CancelMembership').debug());
    // });
});
