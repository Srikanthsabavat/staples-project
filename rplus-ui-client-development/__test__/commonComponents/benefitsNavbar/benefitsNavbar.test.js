/* eslint-disable no-undef */
import React from 'react';
import { mount } from 'enzyme';
import BenefitsNavBar from '../../../../src/client/commonComponents/benefitsNavbar/benefitsNavbar';
import Tabs from '../../../../src/client/commonComponents/benefitsNavbar/tabs';
import renderer from 'react-test-renderer';

describe('<BenefitsNavBar />', () => {

    const defaultProps = {
        tabsData: {
            tabs: [
                { id: 1, name: 'Savings dashboard', href: 'dashboard', color: '#ddd' },
                { id: 2, name: 'Benefits', href: 'benefits', color: '#ddd' },
                { id: 3, name: 'Custom Picks', href: 'carousel', color: '#ddd' }
            ]
        }
    }

    /**
     * Factory function to create a shallowWrapper for the BenefitsNavBar component
     * @function setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    const setup = (props = {}, state = null) => {
        return mount(<BenefitsNavBar {...defaultProps} />);
    }

    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<BenefitsNavBar />).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('check method calls bindUIevents, setStickyHeader, getLoggedInUserInfo and getCookieValue', () => {
        const wrapper = setup();

        jest.spyOn(wrapper.instance(), 'bindUIevents')
            .mockImplementation(() => { });

        jest.spyOn(wrapper.instance(), 'setStickyHeader')
            .mockImplementation(() => { });

        jest.spyOn(wrapper.instance(), 'getLoggedInUserInfo')
            .mockImplementation(() => { });

        jest.spyOn(wrapper.instance(), 'getCookieValue')
            .mockImplementation(() => { });
    })

    it('find out container with stickyNonXs and stickyXs id', () => {
        const wrapper = setup();
        expect(wrapper.find('#stickyNonXs').exists()).toBe(true);
        expect(wrapper.find('#stickyXs').exists()).toBe(true);
    });


    it('find the welcome message present on BenefitsNavbar Component', () => {
        const wrapper = setup();
        expect(wrapper.find('h1').text()).toContain('Welcome back');
    });

    it('find out Tabs Component in both normal breakpoints and x-small breakpoints', () => {
        const wrapper = setup();
        const newProps = Object.assign({}, wrapper.props(), defaultProps)
        wrapper.setProps(newProps);

        expect(wrapper.find('#stickyNonXs').find('.benefitsNavbar__navbarContent').find(Tabs).length).toBe(3);
        expect(wrapper.find('#stickyXs').find('.benefitsNavbar__navbarContent').find(Tabs).length).toBe(3);
    });

    // it('printing or debugging the wrapper instance', () => {
    //     const wrapper = setup();
    //     const newProps = Object.assign({}, wrapper.props(), defaultProps);
    //     wrapper.setProps(newProps);
    //     console.log(wrapper.instance());
    //     console.log(wrapper.debug());
    // });
});
