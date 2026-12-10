import { render } from '@testing-library/react'
import React from 'react'
import DeliveryTruckIcon from '../../icons/delivery-truck'
import LocalStoreIcon from '../../icons/local-store'
import SegmentedControls from './SegmentedControls'

describe('SegmentedControls axe-core coverage', () => {
  const items = [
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
      label: 'Online deals',
      subLabel: 'Use at checkout online',
    },
  ]

  it('axe-core: SegmentedControls', async () => {
    const { container } = render(
      <SegmentedControls
        items={items}
        selectedIndex={0}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })
})
