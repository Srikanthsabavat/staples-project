import { render, screen } from '@testing-library/react'
import React from 'react'
import { ThemeProvider } from 'styled-components'
import AccountIcon, { AccountIcon as NamedAccountIcon } from '../../icons/account'
import DeliveryTruckIcon from '../../icons/delivery-truck'
import ApplePayLogo from '../../icons/logos/apple-pay'
import IllustratedTruckLogo from '../../icons/logos/illustrated-truck'
import migrationMap from '../../icons/migration-map.json'
import MktDeliveryIcon from '../../icons/mkt-delivery'
import MktPaperIcon from '../../icons/mkt-paper'
import MoveToIcon from '../../icons/move-to'
import NumberIcon from '../../icons/number'
import SingleUserCheckIcon from '../../icons/single-user-check'
import { validIcons } from '../../styles/iconRegistry'
import { oversizeIcons } from '../../styles/logoRegistry'
import * as legacySvg from '../../styles/svg'
import { Icon } from './Icon'
import { Logo } from './Logo'

describe('direct icon modules', () => {
  it('style: themed logos fall back to default artwork without a recognized theme', () => {
    const logos = <>
      <IllustratedTruckLogo
        width={100}
        data-testid="direct-truck"
      />
      <Logo
        name="illustrated-truck"
        width={100}
        data-testid="legacy-truck"
      />
    </>
    const { rerender } = render(logos)
    const expectFill = (fill) => {
      expect(screen.getByTestId('direct-truck').querySelector('path')).toHaveAttribute('fill', fill)
      expect(screen.getByTestId('legacy-truck').querySelector('path')).toHaveAttribute('fill', fill)
    }
    expectFill('#C00')
    rerender(<ThemeProvider theme={{ name: 'custom' }}>{logos}</ThemeProvider>)
    expectFill('#C00')
    rerender(<ThemeProvider theme={{ name: 'hitouch' }}>{logos}</ThemeProvider>)
    expectFill('#F60')
  })

  it('style: resolves direct stroke colors with and without a theme', () => {
    const { rerender } = render(<SingleUserCheckIcon
      color="brand"
      data-testid="stroke-icon"
    />)
    expect(screen.getByTestId('stroke-icon').querySelector('path').getAttribute('stroke')).toBeTruthy()
    rerender(
      <ThemeProvider theme={{ tokens: { color_icon_brand: '#123456' } }}>
        <SingleUserCheckIcon
          color="brand"
          data-testid="stroke-icon"
        />
      </ThemeProvider>
    )
    expect(screen.getByTestId('stroke-icon').querySelector('path')).toHaveAttribute('stroke', '#123456')
  })

  it('style: dims disabled direct SVG icons', () => {
    render(<AccountIcon
      disabled
      data-testid="disabled-icon"
    />)
    expect(screen.getByTestId('disabled-icon')).toHaveStyle({ opacity: '0.25' })
  })

  it('ada-functional: preserves numeric icon content and accessible names', () => {
    const { rerender } = render(<NumberIcon size={24}>4.5</NumberIcon>)
    expect(screen.getByLabelText('average rating: 4.5')).toHaveTextContent('4.5')
    rerender(<NumberIcon
      title="Average review"
      size={24}
    >4.5</NumberIcon>)
    expect(screen.getByRole('img', { name: 'Average review' })).toHaveTextContent('4.5')
  })

  it('functional: preserves the legacy registry exports while keeping icon and logo data separate', () => {
    expect(legacySvg.validIcons).toBe(validIcons)
    expect(legacySvg.oversizeIcons).toBe(oversizeIcons)
    expect(validIcons.scales.paths).toBe(validIcons.compare.paths)
    expect(validIcons['arrow-right'].paths).toBe(validIcons['arrow-left'].paths)
    expect(validIcons['arrow-right'].style).toEqual({ transform: 'rotate(180deg)' })
  })

  it('functional: resolves indirect legacy aliases for direct icon modules', () => {
    render(
      <>
        <MoveToIcon data-testid="move-to" />
        <MktPaperIcon data-testid="mkt-paper" />
        <MktDeliveryIcon data-testid="mkt-delivery" />
      </>
    )

    expect(screen.getByTestId('move-to').querySelector('path')).toHaveAttribute('d', validIcons['arrow-left'].paths[0])
    expect(screen.getByTestId('move-to')).toHaveStyle({ transform: 'rotate(180deg)' })
    expect(screen.getByTestId('mkt-paper').querySelector('path')).toHaveAttribute('d', validIcons.paper.paths[0])
    expect(screen.getByTestId('mkt-delivery').querySelectorAll('svg')).toHaveLength(2)
    expect(validIcons['move-to']).toEqual({})
    expect(validIcons['mkt-paper']).toEqual({})
    expect(validIcons['mkt-delivery']).toEqual({})
  })

  it('functional: publishes a complete migration map without broken direct entries', () => {
    expect(migrationMap).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'move-to', component: 'MoveToIcon', source: 'arrow-left' }),
      expect.objectContaining({ name: 'mkt-paper', component: 'MktPaperIcon', source: 'paper' }),
      expect.objectContaining({ name: 'mkt-delivery', component: 'MktDeliveryIcon', source: 'delivery-truck' }),
      expect.objectContaining({ name: 'apple-pay', component: 'ApplePayLogo', kind: 'logo' }),
    ]))
    expect(migrationMap.find(({ name }) => name === 'papersize')).toBeUndefined()
    expect(new Set(migrationMap.map(({ importPath }) => importPath)).size).toBe(migrationMap.length)
  })

  it('functional: exports one data-bound icon component without requiring a name', () => {
    render(
      <AccountIcon
        size={24}
        color="color_icon_brand"
        data-testid="account-icon"
      />
    )

    const icon = screen.getByTestId('account-icon')
    expect(icon.nodeName).toBe('svg')
    expect(icon).toHaveAttribute('height', '24px')
    expect(icon).toHaveAttribute('width', '24px')
    expect(NamedAccountIcon).toBe(AccountIcon)
  })

  it('functional: renders the same definition as the legacy name-based API', () => {
    render(
      <>
        <AccountIcon data-testid="direct-icon" />
        <Icon
          name="account"
          data-testid="legacy-icon"
        />
      </>
    )

    const directPaths = screen.getByTestId('direct-icon').querySelectorAll('path')
    const legacyPaths = screen.getByTestId('legacy-icon').querySelectorAll('path')
    expect([...directPaths].map((path) => path.getAttribute('d'))).toEqual([...legacyPaths].map((path) => path.getAttribute('d')))
  })

  it('ada-functional: supports accessible labels for direct composite icons', () => {
    const { container } = render(
      <DeliveryTruckIcon
        title="Delivery truck"
        data-testid="delivery-icon"
      />
    )

    expect(screen.getByRole('img', { name: 'Delivery truck' })).toBe(screen.getByTestId('delivery-icon'))
    expect(container.querySelectorAll('svg')).toHaveLength(2)
  })

  it('functional: provides individual logo modules with the legacy artwork', () => {
    render(
      <>
        <ApplePayLogo
          width={100}
          data-testid="direct-logo"
        />
        <Logo
          name="apple-pay"
          width={100}
          data-testid="legacy-logo"
        />
      </>
    )

    const directPaths = screen.getByTestId('direct-logo').querySelectorAll('path')
    const legacyPaths = screen.getByTestId('legacy-logo').querySelectorAll('path')
    expect([...directPaths].map((path) => path.getAttribute('d'))).toEqual([...legacyPaths].map((path) => path.getAttribute('d')))
  })
})
