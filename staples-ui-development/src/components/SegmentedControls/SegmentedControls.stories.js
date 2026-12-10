import React, { useState } from 'react'
import DeliveryTruckIcon from '../../icons/delivery-truck'
import LocalStoreIcon from '../../icons/local-store'
import PrintIcon from '../../icons/print'
import { adaComplianceAxeCoreStatus, adaComplianceComponentKeys } from '../../stories/adaComplianceStatusConfig'
import SegmentedControls from './SegmentedControls'

export default {
  title: 'Components/Forms/SegmentedControls',
  component: SegmentedControls,
  parameters: {
    layout: 'centered',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus[adaComplianceComponentKeys.segmentedControls],
    },
  },
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    items: {
      control: 'object',
      description: 'Array of SegmentedControls items with icon, label and optional subLabel',
    },
    selectedIndex: {
      table: { disable: true },
      description: 'Passes index of selected SegmentedControls',
    },
    onSelect: {
      table: { category: 'Callbacks' },
      description: 'Callback occurs when a SegmentedControls is clicked.',
    },
    size: {
      description: 'Size of the screen, can be "xs" for extra small or "lg" for large',
    },
    responsiveWidth: {
      description: 'Allow the width of the button to hug the content.',
    },
    modalTitle: {
      control: 'text',
      description: 'Heading shown in the mobile selection modal.',
      table: {
        category: 'Appearance',
        defaultValue: { summary: 'What coupons would you like to view?' },
      },
    },
  },
}

const TemplateDemo = (args) => {
  const [selectedIndex, setSelectedIndex] = useState(args.selectedIndex ?? 0)

  return (
    <div
      style={{ minHeight: args.size === 'xs' ? 600 : undefined }}
    >
      <SegmentedControls
        {...args}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
      />
    </div>
  )
}

const Template = (args) => (
  <TemplateDemo
    {...args}
  />
)

export const TwoSegmentedControls = Template.bind({})
TwoSegmentedControls.args = {
  items: [
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'In store only',
      subLabel: 'Pick up at your local store',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Online only',
      subLabel: 'Ship to your home or office',
    },
  ],
  selectedIndex: 0,
}

export const FiveSegmentedControls = Template.bind({})
FiveSegmentedControls.args = {
  items: [
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'All Coupons',
      subLabel: 'Browse every available offer',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Online exclusive deals',
      subLabel: 'Use at checkout online',
    },
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'In store only',
      subLabel: 'Pick up at your local store',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Delivery deals',
      subLabel: 'Savings shipped to you',
    },
    {
      icon: (
        <PrintIcon
          size={24}
        />
      ),
      label: 'Print offers',
      subLabel: 'Copy and print services',
    },
  ],
  selectedIndex: 0,
}

export const WithoutIconFiveSegmentedControls = Template.bind({})
WithoutIconFiveSegmentedControls.args = {
  items: [
    {
      label: 'All Coupons',
      subLabel: 'Browse every available offer',
    },
    {
      label: 'Online exclusive deals',
      subLabel: 'Use at checkout online',
    },
    {
      label: 'In store only',
      subLabel: 'Pick up at your local store',
    },
    {
      label: 'Delivery deals',
      subLabel: 'Savings shipped to you',
    },
    {
      label: 'Print offers',
      subLabel: 'Copy and print services',
    },
  ],
  selectedIndex: 0,
}

export const WithoutIconAndSublabel = Template.bind({})
WithoutIconAndSublabel.args = {
  items: [
    {
      label: 'All Coupons',
    },
    {
      label: 'Online exclusive deals',
    },
    {
      label: 'In store only',
    },
    {
      label: 'Delivery deals',
    },
    {
      label: 'Print offers',
    },
  ],
  selectedIndex: 0,
}

export const withIconAndLabel = Template.bind({})
withIconAndLabel.args = {
  items: [
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'All Coupons',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Online exclusive deals',
    },
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'In store only',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Delivery deals',
    },
    {
      icon: (
        <PrintIcon
          size={24}
        />
      ),
      label: 'Print offers',
    },
  ],
  selectedIndex: 0,
}

export const StackedSegmentedControls = Template.bind({})
StackedSegmentedControls.args = {
  items: [
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'All Coupons',
      subLabel: 'Browse every available offer',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Online exclusive deals',
      subLabel: 'Use at checkout online',
    },
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'In store only',
      subLabel: 'Pick up at your local store',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Delivery deals',
      subLabel: 'Savings shipped to you',
    },
    {
      icon: (
        <PrintIcon
          size={24}
        />
      ),
      label: 'Print offers',
      subLabel: 'Copy and print services',
    },
  ],
  selectedIndex: 0,
  isStacked: true,
}

export const xsSegmentedControls = Template.bind({})
xsSegmentedControls.args = {
  items: [
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'All Coupons',
      subLabel: 'Browse every available offer',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Online exclusive deals',
      subLabel: 'Use at checkout online',
    },
    {
      icon: (
        <LocalStoreIcon
          size={24}
        />
      ),
      label: 'In store only',
      subLabel: 'Pick up at your local store',
    },
    {
      icon: (
        <DeliveryTruckIcon
          size={24}
        />
      ),
      label: 'Delivery deals',
      subLabel: 'Savings shipped to you',
    },
    {
      icon: (
        <PrintIcon
          size={24}
        />
      ),
      label: 'Print offers',
      subLabel: 'Copy and print services',
    },
  ],
  selectedIndex: 0,
  size: 'xs',
  modalTitle: 'If I were a title, what title should I be? Perhaps a coupon offering buy two and get one free. Or better yet, a prop—so you could customize me. 🪶',
}
