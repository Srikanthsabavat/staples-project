import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { act } from 'react'
import { Button } from '../Button/Button'
import { Popover } from '../Popover/Popover'
import { Tooltip } from '../Tooltip/Tooltip'
import { Drawer } from './Drawer'

describe('Drawer popup focus', () => {
  it.each([Tooltip, Popover])('ada-functional: plain popup respects the drawer focus boundary with %p', async (Popup) => {
    const user = userEvent.setup()
    render(
      <Drawer arialabel="Help drawer">
        <Drawer.Trigger><Button>Open drawer</Button></Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title><Drawer.Close /></Drawer.Title>
          <Drawer.Body>
            <Popup
              id="drawer-help"
              showOnFocus
              triggerElement={<button type="button">Details</button>}
            >Plain help</Popup>
          </Drawer.Body>
        </Drawer.Content>
      </Drawer>
    )
    await act(async () => { await user.click(screen.getByRole('button', { name: 'Open drawer' })) })
    await act(async () => { await new Promise(resolve => requestAnimationFrame(resolve)) })
    const close = screen.getByRole('button', { name: 'Help drawer, dialog, close' })
    const details = screen.getByRole('button', { name: 'Details' })
    await waitFor(() => { expect(close).toHaveFocus() })
    for (let cycle = 0; cycle < 3; cycle++) {
      await act(async () => { await user.tab() })
      expect(details).toHaveFocus()
      expect(screen.getByRole('tooltip')).toHaveTextContent('Plain help')
      await act(async () => { await user.tab() })
      expect(close).toHaveFocus()
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    }
    await act(async () => { await user.tab({ shift: true }) })
    expect(details).toHaveFocus()
  })

  it.each([false, true])('ada-functional: portaled popup controls resume the drawer tab order with a following control: %s', async (hasFollowingControl) => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(
      <Drawer arialabel="Help drawer">
        <Drawer.Trigger><Button>Open drawer</Button></Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title><Drawer.Close /></Drawer.Title>
          <Drawer.Body>
            <Tooltip
              id="drawer-help"
              onClose={onClose}
              triggerElement={<button type="button">Details</button>}
            >
              <a href="/terms">Terms</a>
            </Tooltip>
            {hasFollowingControl && <button type="button">After details</button>}
          </Drawer.Body>
        </Drawer.Content>
      </Drawer>
    )
    await act(async () => { await user.click(screen.getByRole('button', { name: 'Open drawer' })) })
    await act(async () => { await new Promise(resolve => requestAnimationFrame(resolve)) })
    const close = screen.getByRole('button', { name: 'Help drawer, dialog, close' })
    await waitFor(() => { expect(close).toHaveFocus() })
    await act(async () => { await user.tab() })
    const popup = await screen.findByRole('dialog', { name: 'Details' })
    expect(screen.getByRole('dialog', { name: 'Help drawer' })).not.toContainElement(popup)
    await act(async () => { await user.tab() })
    expect(screen.getByRole('link', { name: 'Terms' })).toHaveFocus()
    onClose.mockClear()
    await act(async () => { await user.tab() })
    expect(hasFollowingControl ? screen.getByRole('button', { name: 'After details' }) : close).toHaveFocus()
    expect(screen.queryByRole('dialog', { name: 'Details' })).not.toBeInTheDocument()
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)) })
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('dialog', { name: 'Help drawer' })).toBeInTheDocument()
    act(() => { screen.getByRole('button', { name: 'Details' }).focus() })
    await screen.findByRole('dialog', { name: 'Details' })
    await act(async () => { await user.tab() })
    expect(screen.getByRole('link', { name: 'Terms' })).toHaveFocus()
    await act(async () => { await user.tab({ shift: true }) })
    expect(screen.getByRole('button', { name: 'Details' })).toHaveFocus()
    expect(screen.queryByRole('dialog', { name: 'Details' })).not.toBeInTheDocument()
  })
})
