import { act, fireEvent, render, screen, within } from '@testing-library/react'
import React from 'react'
import { tokens } from '../styles/tokens'
import { IconCatalog } from './IconCatalog'

jest.mock('./iconCatalogModules', () => {
  const icons = {
    './close.js': jest.requireActual('../icons/close'),
    './delivery-truck.js': jest.requireActual('../icons/delivery-truck'),
    './logos/apple-pay.js': jest.requireActual('../icons/logos/apple-pay'),
  }
  return {
    __esModule: true,
    default: (path) => icons[path] || { default: () => null },
  }
})

describe('Storybook icon catalog', () => {
  const findCard = (name) => {
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find an icon or logo' }), {
      target: { value: name },
    })
    return screen.getByLabelText(`Show import details for ${name}`).closest('article')
  }

  afterEach(() => jest.useRealTimers())

  it.each([
    ['quotation marks', ['quote'], ['1099']],
    ['price', ['1099'], ['quote']],
    ['gpu', ['graphics-card'], ['credit-card']],
    ['payment', ['credit-card', 'apple-pay'], ['graphics-card', 'easy-rewards-card']],
    ['login', ['sign-in'], ['dollar-sign']],
    ['thumbtack', ['pin'], ['location']],
    ['headset', ['consultant', 'call-us'], ['graphics-card']],
    ['security code', ['amex-cvv', 'visa-cvv'], ['master-card']],
    ['money back guarantee', ['money-back-guarentee'], []],
    ['chevron down', ['caret-down', 'caret_down', 'mini-caret-down'], ['caret-up', 'caret-right']],
    ['right arrow', ['arrow-right'], ['arrow-left']],
    ['x mark', ['close', 'mini-close', 'cancel', 'clear'], ['twitter']],
    ['dislike', ['thumbs-down', 'thumbs-down-selected'], ['thumbs-up', 'thumbs-up-selected']],
  ])('functional: search for "%s" matches the intended icons and logos', (query, included, excluded) => {
    render(<IconCatalog />)
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find an icon or logo' }), {
      target: { value: query },
    })

    included.forEach((name) => {
      expect(screen.getByLabelText(`Show import details for ${name}`)).toBeInTheDocument()
    })
    excluded.forEach((name) => {
      expect(screen.queryByLabelText(`Show import details for ${name}`)).not.toBeInTheDocument()
    })
  })

  it('functional: preview and header toggle details while expanded content stays open', () => {
    render(<IconCatalog />)
    const card = findCard('close')
    const details = card.querySelector('details')
    const indicator = within(card).getByRole('img', { name: /Adjustable color/ })

    fireEvent.click(card)
    fireEvent.click(indicator)
    expect(details).not.toHaveAttribute('open')
    fireEvent.click(card.querySelector('svg[data-sui]'))
    expect(details).toHaveAttribute('open')
    fireEvent.click(card)
    expect(details).toHaveAttribute('open')
    fireEvent.click(indicator)
    expect(details).toHaveAttribute('open')
    fireEvent.click(within(details).getByText('Keywords'))
    expect(details).toHaveAttribute('open')
    fireEvent.click(card.querySelector('svg[data-sui]'))
    expect(details).not.toHaveAttribute('open')
    fireEvent.click(card.querySelector('svg[data-sui]'))
    expect(details).toHaveAttribute('open')
    const summary = within(card).getByLabelText('Hide import details for close')
    fireEvent.click(summary.querySelector('svg'))
    fireEvent(details, new Event('toggle'))
    expect(details).not.toHaveAttribute('open')
    fireEvent.click(within(card).getByText('close'))
    fireEvent(details, new Event('toggle'))
    expect(details).toHaveAttribute('open')
  })

  it('functional: copying an import keeps the tile expanded', async () => {
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    try {
      render(<IconCatalog />)
      const card = findCard('close')
      fireEvent.click(within(card).getByRole('button', { name: 'Show import details preview for close' }))
      fireEvent.click(within(card).getByRole('button', { name: 'Copy import for close' }))
      expect(await screen.findByText('Copied import for close.')).toBeInTheDocument()
      expect(writeText).toHaveBeenCalledWith("import CloseIcon from 'staples-ui/dist/icons/close'")
      expect(card.querySelector('details')).toHaveAttribute('open')
    } finally {
      if (originalClipboard) Object.defineProperty(navigator, 'clipboard', originalClipboard)
      else delete navigator.clipboard
    }
  })

  it('functional: replaces the color filter with per-icon indicators and previews on hover', () => {
    jest.useFakeTimers()
    render(<IconCatalog />)
    expect(screen.queryByRole('combobox', { name: 'Color' })).not.toBeInTheDocument()
    const card = findCard('close')
    const indicator = within(card).getByRole('img', { name: /Adjustable color/ })
    const icon = card.querySelector('svg[data-sui]')
    expect(indicator).not.toHaveAttribute('title')
    expect(indicator).toHaveStyle({ position: 'absolute', background: 'transparent' })
    expect(icon).toHaveAttribute('height', '96px')
    const originalStyle = getComputedStyle(icon).fill
    const originalIndicatorColor = getComputedStyle(indicator).color
    fireEvent.mouseEnter(indicator)
    const firstColor = getComputedStyle(icon).fill
    expect(firstColor).not.toBe(originalStyle)
    expect(indicator).toHaveStyle({ color: tokens.color_blue_700 })
    act(() => jest.advanceTimersByTime(1300))
    expect(getComputedStyle(icon).fill).not.toBe(firstColor)
    expect(indicator).toHaveStyle({ color: tokens.color_red_600 })
    fireEvent.mouseLeave(indicator)
    expect(getComputedStyle(icon).fill).toBe(originalStyle)
    expect(getComputedStyle(indicator).color).toBe(originalIndicatorColor)
    expect(jest.getTimerCount()).toBe(0)
  })

  it('ada-functional: indicator previews on focus without toggling details', () => {
    jest.useFakeTimers()
    render(<IconCatalog />)
    const card = findCard('close')
    const indicator = within(card).getByRole('img', { name: /Adjustable color/ })
    const icon = card.querySelector('svg[data-sui]')
    const originalStyle = getComputedStyle(icon).fill
    fireEvent.focus(indicator)
    expect(getComputedStyle(icon).fill).not.toBe(originalStyle)
    fireEvent.click(indicator)
    expect(card.querySelector('details')).not.toHaveAttribute('open')
    fireEvent.click(within(card).getByRole('button', { name: 'Show import details preview for close' }))
    fireEvent.blur(indicator)
    expect(card.querySelector('details')).toHaveAttribute('open')
    expect(getComputedStyle(icon).fill).not.toBe(originalStyle)
    fireEvent.click(within(card).getByLabelText('Hide import details for close'))
    fireEvent(card.querySelector('details'), new Event('toggle'))
    expect(getComputedStyle(icon).fill).toBe(originalStyle)
  })

  it('functional: opening details previews both layers of adjustable icons', () => {
    jest.useFakeTimers()
    render(<IconCatalog />)
    const card = findCard('delivery-truck')
    const icons = [...card.querySelectorAll('svg[data-sui]')]
    const originalFill = getComputedStyle(icons[0]).fill
    expect(icons).toHaveLength(2)
    fireEvent.click(within(card).getByLabelText('Show import details for delivery-truck'))
    fireEvent(card.querySelector('details'), new Event('toggle'))
    expect(getComputedStyle(icons[0]).fill).not.toBe(originalFill)
    expect(getComputedStyle(icons[1]).fill).toBe(getComputedStyle(icons[0]).fill)
    act(() => jest.advanceTimersByTime(1300))
    expect(getComputedStyle(icons[1]).fill).toBe(getComputedStyle(icons[0]).fill)
  })

  it('functional: fixed-color logos show a crossed-out wrench and keep their colors', () => {
    jest.useFakeTimers()
    render(<IconCatalog />)
    const card = findCard('apple-pay')
    const indicator = within(card).getByRole('img', { name: /Fixed colors/ })
    const originalIcon = card.querySelector('[data-sui]').outerHTML
    const originalIndicatorColor = getComputedStyle(indicator).color
    expect(indicator.querySelectorAll('path')).toHaveLength(3)
    fireEvent.mouseEnter(indicator)
    fireEvent.click(indicator)
    act(() => jest.advanceTimersByTime(2600))
    expect(card.querySelector('[data-sui]').outerHTML).toBe(originalIcon)
    expect(getComputedStyle(indicator).color).toBe(originalIndicatorColor)
    expect(jest.getTimerCount()).toBe(0)
  })

  it('ada-functional: reduced motion shows a static alternate color without cycling', () => {
    jest.useFakeTimers()
    const originalMatchMedia = window.matchMedia
    window.matchMedia = jest.fn(() => ({ matches: true }))
    try {
      render(<IconCatalog />)
      const card = findCard('close')
      const icon = card.querySelector('svg[data-sui]')
      const originalStyle = getComputedStyle(icon).fill
      const indicator = within(card).getByRole('img', { name: /Adjustable color/ })
      fireEvent.mouseEnter(indicator)
      const previewStyle = getComputedStyle(icon).fill
      expect(previewStyle).not.toBe(originalStyle)
      act(() => jest.advanceTimersByTime(3900))
      expect(getComputedStyle(icon).fill).toBe(previewStyle)
      expect(indicator).toHaveStyle({ color: tokens.color_blue_700 })
      expect(jest.getTimerCount()).toBe(0)
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  it('functional: shows searchable metadata in expanded import details', () => {
    render(<IconCatalog />)

    expect(screen.getByRole('combobox', { name: 'Category' })).toHaveTextContent('Payment')
    expect(screen.queryByRole('option', { name: 'Payment cards' })).not.toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Double icons' })).not.toBeInTheDocument()

    fireEvent.change(screen.getByRole('searchbox', { name: 'Find an icon or logo' }), {
      target: { value: 'cross' },
    })

    const details = screen.getByLabelText('Show import details for close').closest('details')
    fireEvent.click(within(details).getByText('close'))

    expect(details).toHaveAttribute('open')
    expect(within(details).getByText('Keywords')).toBeInTheDocument()
    expect(within(details).getByText(/cross, x mark/)).toBeInTheDocument()
    expect(within(details).getByText('Category')).toBeInTheDocument()
    expect(within(details).getByText('Actions & status')).toBeInTheDocument()
    expect(within(details).getByText('Type')).toBeInTheDocument()
    expect(within(details).getByText('Icon')).toBeInTheDocument()
    expect(within(details).getByText('Color')).toBeInTheDocument()
    expect(within(details).getByText('Customizable with the color prop')).toBeInTheDocument()
    expect(within(details).queryByText('Structure')).not.toBeInTheDocument()

    fireEvent.change(screen.getByRole('searchbox', { name: 'Find an icon or logo' }), {
      target: { value: 'delivery-truck' },
    })
    const layeredDetails = screen.getByLabelText('Show import details for delivery-truck').closest('details')
    fireEvent.click(within(layeredDetails).getByText('delivery-truck'))

    expect(within(layeredDetails).getByText('Shipping & delivery')).toBeInTheDocument()
    expect(within(layeredDetails).getByText('Structure')).toBeInTheDocument()
    expect(within(layeredDetails).getByText('Layered icon')).toBeInTheDocument()
  })
})
