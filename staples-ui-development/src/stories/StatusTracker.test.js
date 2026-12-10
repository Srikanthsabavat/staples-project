import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import React from 'react'
import { StatusTracker } from './StatusTracker.stories'

describe('migration tracker', () => {
  const originalFetch = global.fetch
  beforeEach(() => {
    window.localStorage.clear()
    global.fetch = jest.fn().mockResolvedValue({ ok: true })
  })
  afterEach(() => { global.fetch = originalFetch; window.localStorage.clear() })

  it('functional: filters columns and applications without hiding library readiness', () => {
    render(<StatusTracker />)
    fireEvent.click(screen.getByRole('button', { name: 'Individual Icon Imports' }))
    expect(screen.getByRole('columnheader', { name: 'ProductHighlight' })).toBeInTheDocument()
    expect(screen.queryByRole('columnheader', { name: 'Dynamic Font Files' })).not.toBeInTheDocument()
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find your application' }), { target: { value: 'idm-ui-client' } })
    expect(screen.getByText(/1 of 57 applications shown/)).toBeInTheDocument()
    const table = screen.getByRole('table')
    expect(within(table).getByRole('link', { name: 'staples-ui' })).toBeInTheDocument()
    expect(within(table).getByRole('link', { name: 'idm-ui-client' })).toBeInTheDocument()
    expect(within(table).getByRole('combobox', { name: 'idm-ui-client Individual Icon Imports ProductHighlight status' })).toBeEnabled()
    expect(within(table).getAllByText('Contact').length).toBeGreaterThan(1)
    const iconPriority = screen.getByLabelText('Why Icon is high priority').closest('details')
    fireEvent.click(within(iconPriority).getByText('High'))
    expect(within(iconPriority).getByText(/about 233 kB \(90%\) less to download/)).toBeInTheDocument()
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('functional: explains the Dynamic Font Files priority in a tooltip and disclosure', () => {
    render(<StatusTracker />)
    const fontPriority = screen.getByLabelText('Why Dynamic Font Files is high priority')

    expect(fontPriority).toHaveAttribute('title', expect.stringMatching(/interpolated weights can render inconsistently/))

    fireEvent.click(fontPriority)

    expect(screen.getByText(/Testing this rollout against approved designs can surface those differences/)).toBeInTheDocument()
  })

  it('functional: preserves pending historical statuses and saves a new checkpoint independently', async () => {
    window.localStorage.setItem('suiMigrationStatusPendingUpdates', JSON.stringify([
      { type: 'migrationStatusUpdate', projectId: 'staples-ui', migration: 'individualIconImports', status: 'qa', updatedAt: '2026-09-22T12:00:00.000Z' },
    ]))
    render(<StatusTracker />)
    fireEvent.click(screen.getByRole('button', { name: 'Individual Icon Imports' }))
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find your application' }), { target: { value: 'not-a-repository' } })
    expect(screen.getByRole('combobox', { name: 'staples-ui Individual Icon Imports Icon status' })).toHaveValue('qa')
    fireEvent.change(screen.getByRole('combobox', { name: 'staples-ui Individual Icon Imports DoubleIcon status' }), { target: { value: 'development' } })
    await waitFor(() => expect(screen.getByText('Saved')).toBeInTheDocument())
    const request = JSON.parse(global.fetch.mock.calls[0][1].body)
    expect(request.metadata).toEqual(expect.objectContaining({ projectId: 'staples-ui', migration: 'iconComponentProps', status: 'development' }))
    expect(JSON.parse(window.localStorage.getItem('suiMigrationStatusPendingUpdates'))).toEqual(expect.arrayContaining([
      expect.objectContaining({ migration: 'individualIconImports', status: 'qa' }),
      expect.objectContaining({ migration: 'iconComponentProps', status: 'development' }),
    ]))
  })

  it('style: raises an open contact disclosure above subsequent sticky table rows', () => {
    const { container } = render(<StatusTracker />)
    const contact = container.querySelector('summary[aria-label="Contact details for idm-ui-client"]')

    expect(contact).toBeInTheDocument()

    const contactDisclosure = contact.closest('details')

    contactDisclosure.open = true
    fireEvent(contactDisclosure, new Event('toggle'))

    expect(contact.closest('td')).toHaveStyle({ zIndex: 7 })
  })
})
