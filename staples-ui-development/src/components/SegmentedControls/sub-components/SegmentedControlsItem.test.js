import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { SegmentedControlsItem } from './SegmentedControlsItem'
import { SegmentedControlsMobileItem } from './SegmentedControlsItemSmall'

describe('SegmentedControlsItem', () => {
  const item = {
    icon: <span data-testid="desktop-icon">Icon</span>,
    label: 'Shipping method',
    subLabel: 'Arrives by tomorrow',
  }

  it('axe-core: SegmentedControls item tabs', async () => {
    const { container } = render(
      <div role="tablist">
        <SegmentedControlsItem
          index={0}
          selectedIndex={0}
          item={item}
        />
        <SegmentedControlsMobileItem
          index={1}
          selectedIndex={0}
          item={{
            icon: <span data-testid="axe-mobile-icon">Icon</span>,
            label: 'Online coupons',
            subLabel: 'Use at checkout',
          }}
          size="xs"
        />
      </div>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: renders desktop item as a selectable tab', () => {
    render(
      <SegmentedControlsItem
        index={1}
        selectedIndex={1}
        item={item}
      />
    )

    const tab = screen.getByRole('tab', {
      name: 'Shipping method Arrives by tomorrow',
    })

    expect(tab).toHaveAttribute('aria-selected', 'true')
    expect(tab).toHaveAttribute('tabIndex', '0')
    expect(screen.getByTitle('Shipping method')).toHaveTextContent(
      'Shipping meth'
    )
    expect(screen.getByTitle('Shipping method')).toHaveAttribute(
      'title',
      'Shipping method'
    )
    expect(screen.getByText('Arrives by tomorrow')).toHaveAttribute(
      'title',
      'Arrives by tomorrow'
    )
    expect(screen.getByTestId('desktop-icon')).toBeInTheDocument()
  })

  it('functional: selects desktop item on click, Enter, and Space', () => {
    const onSelect = jest.fn()

    render(
      <SegmentedControlsItem
        index={2}
        selectedIndex={0}
        item={item}
        onSelect={onSelect}
      />
    )

    const tab = screen.getByRole('tab')

    fireEvent.click(tab)
    fireEvent.keyDown(tab, { key: 'Enter' })
    fireEvent.keyDown(tab, { key: ' ' })

    expect(onSelect).toHaveBeenNthCalledWith(1, 2)
    expect(onSelect).toHaveBeenNthCalledWith(2, 2)
    expect(onSelect).toHaveBeenNthCalledWith(3, 2)
  })

  it('functional: truncates long desktop labels while preserving title text', () => {
    render(
      <SegmentedControlsItem
        index={0}
        selectedIndex={1}
        item={{
          label: 'Very long shipping method label',
          subLabel: 'This supporting label is longer than thirty characters',
        }}
      />
    )

    expect(screen.getByTitle('Very long shipping method label')).toHaveTextContent(
      'Very long shi'
    )
    expect(
      screen.getByTitle('This supporting label is longer than thirty characters')
    ).toHaveTextContent('This supporting label is longe')
  })

  it('snapshot: desktop and mobile item render states', () => {
    const { container } = render(
      <>
        <SegmentedControlsItem
          index={0}
          selectedIndex={0}
          item={item}
          isStacked
        />
        <SegmentedControlsMobileItem
          index={1}
          selectedIndex={0}
          item={{
            icon: <span data-testid="snapshot-mobile-icon">Icon</span>,
            label: 'Online coupons',
            subLabel: 'Use at checkout',
          }}
          size="xs"
        />
      </>
    )

    expect(container).toMatchSnapshot()
  })
})

describe('SegmentedControlsMobileItem', () => {
  const item = {
    icon: <span data-testid="mobile-icon">Icon</span>,
    label: 'Online coupons',
    subLabel: 'Use at checkout',
  }

  it('ada-functional: renders mobile list item as a selectable tab', () => {
    render(
      <SegmentedControlsMobileItem
        index={0}
        selectedIndex={0}
        item={item}
        size="xs"
      />
    )

    const tab = screen.getByRole('tab', { name: 'Online coupons' })

    expect(tab).toHaveAttribute('aria-selected', 'true')
    expect(tab).toHaveAttribute('tabIndex', '0')
    expect(tab).toHaveTextContent('Online coupon')
    expect(screen.getByText('Use at checkout')).toBeInTheDocument()
    expect(screen.getByTestId('mobile-icon')).toBeInTheDocument()
  })

  it('functional: selects mobile item on click, Enter, and Space', () => {
    const onSelect = jest.fn()

    render(
      <SegmentedControlsMobileItem
        index={3}
        selectedIndex={0}
        item={item}
        size="xs"
        onSelect={onSelect}
      />
    )

    const tab = screen.getByRole('tab')

    fireEvent.click(tab)
    fireEvent.keyDown(tab, { key: 'Enter' })
    fireEvent.keyDown(tab, { key: ' ' })

    expect(onSelect).toHaveBeenNthCalledWith(1, 3)
    expect(onSelect).toHaveBeenNthCalledWith(2, 3)
    expect(onSelect).toHaveBeenNthCalledWith(3, 3)
  })

  it('functional: renders mobile item without optional sublabel or callback', () => {
    render(
      <SegmentedControlsMobileItem
        index={0}
        selectedIndex={1}
        item={{ label: 'All coupons' }}
        size="xs"
      />
    )

    const tab = screen.getByRole('tab', { name: 'All coupons' })

    fireEvent.click(tab)

    expect(tab).toHaveAttribute('aria-selected', 'false')
    expect(screen.queryByText('Use at checkout')).not.toBeInTheDocument()
  })
})
