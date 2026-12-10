/* eslint-disable no-undef */
import React from 'react';
import { mount } from 'enzyme';
import Tabs from '../../../../src/client/commonComponents/benefitsNavbar/tabs'
import renderer from 'react-test-renderer';

describe('<Tabs />', () => {

    const defaultProps = {
        isActive: true,
        name: 'Custom Picks',
        onActiveTab: () => { }
    }

    /**
     * Factory function to create a shallowWrapper for the Tabs component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    const setup = (props = {}, state = null) => {
        return mount(<Tabs {...defaultProps} />);
    }

    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<Tabs />).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('find the anchor tag present on tab', () => {
        const wrapper = setup();
        expect(wrapper.find('a').length).toBe(1);
    });

    it('call onActiveTab method on clicking tab', () => {
        const wrapper = setup();
        wrapper.find('div').simulate('click');
    });

    it('active class present on active tab', () => {
        const wrapper = setup();
        const newProps = Object.assign({}, wrapper.props(), defaultProps);
        wrapper.setProps(newProps);
        expect(wrapper.find('.benefitsNavbar__active')).toBeDefined();
    });

    it('active class undefined on non-active tab', () => {
        const wrapper = setup();
        const dummyProps = {
            isActive: false,
        }
        const newProps = Object.assign({}, wrapper.props(), dummyProps);
        wrapper.setProps(newProps);
        expect(wrapper.find('div').prop('className')).toEqual('benefitsNavbar__navTab ');
    });
});
