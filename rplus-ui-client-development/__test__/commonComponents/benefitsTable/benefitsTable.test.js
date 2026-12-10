/* eslint-disable no-undef */
import React from 'react';
import { mount } from 'enzyme';
import BenefitsTable from '../../../../src/client/commonComponents/benefitsTable/benefitsTable'
import renderer from 'react-test-renderer';

describe('<BenefitsTable />', () => {

    const defaultProps = {
        savingsInfo: [
            {
                type: 'LTS',
                amount: '1667.56'
            },
            {
                type: 'CATEGORY',
                amount: '139.0',
                savingsBreakdown: [
                    {
                        title: 'Custom Pick savings',
                        amount: '40',
                        description: 'Custom Pick savings',
                        percentage: '28.77',
                        priority: '3',
                        shortDescription: 'Custom Pick savings'
                    },
                    {
                        title: 'Paper savings',
                        amount: '35',
                        description: 'Paper savings',
                        percentage: '25.17',
                        priority: '4',
                        shortDescription: 'Paper savings'
                    },
                    {
                        title: 'Business Exclusive pricing',
                        amount: '35',
                        description: 'Business Exclusive pricing',
                        percentage: '25.17',
                        priority: '6',
                        shortDescription: 'Business Exclusive pricing'
                    },
                    {
                        title: 'Free next-day delivery savings',
                        amount: '10',
                        description: 'Free next-day delivery savings',
                        percentage: '7.19',
                        priority: '1',
                        shortDescription: 'Free next-day delivery savings'
                    },
                    {
                        title: 'MORE account 5% Rewards back',
                        amount: '10',
                        description: 'MORE account 5% Rewards back',
                        percentage: '7.19',
                        priority: '7',
                        shortDescription: 'MORE account 5% Rewards back'
                    },
                    {
                        title: 'Ink & toner 10% Rewards back',
                        amount: '5',
                        description: 'Ink & toner 10% Rewards back',
                        percentage: '3.59',
                        priority: '2',
                        shortDescription: 'Ink & toner 10% Rewards back'
                    },
                    {
                        title: '$2 ink & toner recycling Rewards',
                        amount: '4',
                        description: '$2 ink & toner recycling Rewards',
                        percentage: '2.87',
                        priority: '5',
                        shortDescription: '$2 ink & toner recycling Rewards'
                    },
                    {
                        title: 'Others',
                        amount: '0',
                        description: 'Others',
                        percentage: '0',
                        priority: '8',
                        shortDescription: 'Others'
                    }
                ],
                totalSavings: {
                    description: 'Total saved',
                    title: 'Saved',
                    amount: 139,
                    percentage: 100
                }
            },
            {
                type: 'PERIODIC',
                amount: '138.55'
            }
        ]
    }

    /**
     * Factory function to create a shallowWrapper for the BenefitsTable component
     * @function setup
     * @param {Object} store - component store for this setup
     * @param {Object} props - component props specific to this setup
     * @param {any} state - initial state for this setup
     * @returns {shallowWrapper}
     */
    const setup = (props = {}, state = null) => {
        return mount(<BenefitsTable {...defaultProps} />);
    }

    it('renders without crashing', () => {
        const wrapper = setup();
        expect(wrapper).toBeDefined();
    });

    it('renders correctly', () => {
        const tree = renderer.create(<BenefitsTable />).toJSON;
        expect(tree).toMatchSnapshot();
    });

    it('check method calls rendertable, handleHover and handleOnMouseOut', () => {
        const wrapper = setup();

        jest.spyOn(wrapper.instance(), 'rendertable')
            .mockImplementation(() => { });

        jest.spyOn(wrapper.instance(), 'handleHover')
            .mockImplementation(() => { });

        jest.spyOn(wrapper.instance(), 'handleOnMouseOut')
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
