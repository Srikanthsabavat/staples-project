/* eslint-disable no-undef */
import React from 'react';
import { shallow, mount } from 'enzyme';
import PieChartHub from '../../../../src/client/commonComponents/pieChart/pieChartHub'
import renderer from 'react-test-renderer';

describe('<PieChartHub />', () => {

    const defaultProps = {
        dashboardInfo: {
            membership: {
                joinDate: 'Mon Nov 05 16:06:43 EST 2018',
                membershipType: 'REWARDSPLUS',
                membershipStatus: 'OPTIMISTICALLY_ENROLLED',
                rewardsId: '3251540955',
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
        isLegendPartitionRequired: false,
        chartHeight: 400,
        chartPadding: 36
    }

    /**
     * Factory function to create a shallowWrapper for the PieChartHub component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    const setup = (props = {}, state = null) => {
        return mount(<PieChartHub {...defaultProps} />);
    }

    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<PieChartHub />).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('check method calls drawPieChart, breakpointCallback and updateBreakpoint', () => {
        const wrapper = setup();

        jest.spyOn(wrapper.instance(), 'drawPieChart')
            .mockImplementation(() => { });

        jest.spyOn(wrapper.instance(), 'breakpointCallback')
            .mockImplementation(() => { });

        jest.spyOn(wrapper.instance(), 'updateBreakpoint')
            .mockImplementation(() => { });
    })

    // it('find out container with stickyNonXs and stickyXs id', () => {
    //     const wrapper = setup();
    //     expect(wrapper.find('#stickyNonXs').exists()).toBe(true);
    //     expect(wrapper.find('#stickyXs').exists()).toBe(true);
    // });


    // it('find the welcome message present on BenefitsNavbar Component', () => {
    //     const wrapper = setup();
    //     expect(wrapper.find('h1').text()).toContain('Welcome back');
    // });

    // it('find out Tabs Component in both normal breakpoints and x-small breakpoints', () => {
    //     const wrapper = setup();
    //     const newProps = Object.assign({}, wrapper.props(), defaultProps)
    //     wrapper.setProps(newProps);

    //     expect(wrapper.find('#stickyNonXs').find('.benefitsNavbar__navbarContent').find(Tabs).length).toBe(3);
    //     expect(wrapper.find('#stickyXs').find('.benefitsNavbar__navbarContent').find(Tabs).length).toBe(3);
    // });

    it('printing or debugging the wrapper instance', () => {
        const wrapper = setup();
        const newProps = Object.assign({}, wrapper.props(), defaultProps);
        wrapper.setProps(newProps);
        console.log(wrapper.instance());
        console.log(wrapper.debug());
    });
});
