import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import { Tooltip } from './Tooltip'

describe('Tooltip', () => {
  it.each([false, true])('ada-functional: Tab leaves %s interactive content without an exit announcement or extra stop', async (interactive) => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(
      <>
        <Tooltip
          id="exit-announcement"
          onClose={onClose}
          triggerElement={<button type="button">Details</button>}
        >
          {interactive ? <a href="/terms">Terms</a> : 'Help text'}
        </Tooltip>
        <button type="button">Next control</button>
      </>
    )
    await act(async () => { await user.tab() })
    await screen.findByRole(interactive ? 'dialog' : 'tooltip')
    if (interactive) {
      await act(async () => { await user.tab() })
      expect(screen.getByRole('link', { name: 'Terms' })).toHaveFocus()
    }
    onClose.mockClear()
    await act(async () => { await user.tab() })
    expect(screen.getByRole('button', { name: 'Next control' })).toHaveFocus()
    expect(screen.queryByRole(interactive ? 'dialog' : 'tooltip')).not.toBeInTheDocument()
    expect(screen.queryByText(/Exited tooltip|Exited dialog/)).not.toBeInTheDocument()
    expect(screen.queryByRole('note')).not.toBeInTheDocument()
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)) })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: floating linked content uses the DOM trigger for naming and focus return', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip
        id="floating-links"
        behavior="float"
        triggerElement={<button type="button">Floating details</button>}
      >
        <a href="/terms">Terms</a>
      </Tooltip>
    )
    const trigger = screen.getByRole('button', { name: 'Floating details' })
    await act(async () => { await user.hover(trigger) })
    fireEvent.mouseMove(trigger, { clientX: 100, clientY: 100 })
    expect(await screen.findByRole('dialog', { name: 'Floating details' })).toBeInTheDocument()
    await act(async () => { trigger.focus(); await user.tab() })
    expect(screen.getByRole('link')).toHaveFocus()
    await act(async () => { await user.keyboard('{Escape}') })
    expect(trigger).toHaveFocus()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
  it('ada-functional: plain tooltips retain existing descriptions and clear only their own relationship on dismissal', async () => {
    const user = userEvent.setup()
    render(
      <>
        <span id="existing-help">Existing help</span>
        <Tooltip
          id="plain-help"
          triggerElement={<button
            type="button"
            aria-describedby="existing-help"
          >Details</button>}
        >
          Supplemental details
        </Tooltip>
      </>
    )
    const trigger = screen.getByRole('button', { name: 'Details' })
    await act(async () => { trigger.focus() })
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Supplemental details')
    expect(trigger).toHaveAccessibleDescription('Existing help Supplemental details')
    expect(trigger).not.toHaveAttribute('aria-haspopup')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await act(async () => { await user.keyboard('{Escape}') })
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveAccessibleDescription('Existing help')
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('ada-functional: existing interactive tooltip content supports fields and returns focus on Escape', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip
        id="editable-help"
        triggerElement={<button type="button">Plan notes</button>}
      >
        <textarea aria-label="Notes" />
      </Tooltip>
    )
    const trigger = screen.getByRole('button', { name: 'Plan notes' })
    await act(async () => { trigger.focus() })
    expect(await screen.findByRole('dialog', { name: 'Plan notes' })).not.toHaveAttribute('aria-modal', 'true')
    await act(async () => { await user.tab() })
    const field = screen.getByRole('textbox', { name: 'Notes' })
    expect(field).toHaveFocus()
    await act(async () => { await user.type(field, 'First line{Enter}Second line') })
    expect(field).toHaveValue('First line\nSecond line')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await act(async () => { await user.hover(field); await user.unhover(field) })
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await act(async () => { await user.keyboard('{Escape}') })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('ada-functional: Shift+Tab from linked content returns to the trigger without reopening', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip
        id="linked-help"
        triggerElement={<button type="button">Plan terms</button>}
      >
        <a href="/terms">Terms</a>
      </Tooltip>
    )
    const trigger = screen.getByRole('button', { name: 'Plan terms' })
    await act(async () => { trigger.focus() })
    await screen.findByRole('dialog', { name: 'Plan terms' })
    await act(async () => { await user.tab() })
    expect(screen.getByRole('link')).toHaveFocus()
    await act(async () => { await user.tab({ shift: true }) })
    expect(trigger).toHaveFocus()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('ada-functional: Enter remains available to native text-input triggers', () => {
    render(
      <Tooltip
        id="input-help"
        triggerElement={<input aria-label="Search" />}
      >
        Search instructions
      </Tooltip>
    )
    expect(fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' })).toBe(true)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })
  it('renders as expected, matching snapshot', () => {
    let component
    act(() => {
      component = renderer.create(<Tooltip
        triggerElement={defaultProps.triggerElement}
        id={defaultProps.id}
        openModal={defaultProps.openModal}
        behavior={defaultProps.behavior}
        _isRunFromSnapshotTest
      >
        {defaultProps.children}
      </Tooltip>)
    })
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('ada-functional: should show tooltip on focus and hide on blur', async () => {
    render(
      <>
        <Tooltip
          data-testid={defaultProps.testId}
          triggerElement={defaultProps.triggerElement}
          id={defaultProps.id}
          _isRunFromSnapshotTest
        >
          {defaultProps.children}
        </Tooltip>
        <button>Next focus target</button>
      </>
    )
  
    const trigger = screen.getByText('Card Example')
    expect(trigger).toBeInTheDocument()
  
    await act(async () => {
      await userEvent.tab()
    })
    expect(trigger).toHaveFocus()
  
    // Wait for tooltip to appear
    await waitFor(() => {
      expect(screen.getByText('Tooltip text')).toBeVisible()
    })
  
    await act(async () => {
      await userEvent.tab()
    })
    expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Next focus target' })).toHaveFocus()
  
    // Wait for tooltip to disappear
    await waitFor(() => {
      expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument()
    })
  })

  it('ada-functional: allows keyboard focus to leave a focus-opened tooltip', async () => {
    render(
      <>
        <Tooltip
          data-testid={defaultProps.testId}
          triggerElement={defaultProps.triggerElement}
          id={defaultProps.id}
          _isRunFromSnapshotTest
        >
          {defaultProps.children}
        </Tooltip>
        <button>Next focus target</button>
      </>
    )

    const trigger = screen.getByText('Card Example')
    const nextFocusTarget = screen.getByRole('button', {
      name: 'Next focus target',
    })

    await act(async () => {
      await userEvent.tab()
    })
    expect(trigger).toHaveFocus()

    await waitFor(() => {
      expect(screen.getByText('Tooltip text')).toBeVisible()
    })

    await act(async () => {
      await userEvent.tab()
    })
    expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument()

    expect(nextFocusTarget).toHaveFocus()
    await waitFor(() => {
      expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument()
    })
  })

  it('ada-functional: allows keyboard focus to move into linked tooltip content', async () => {
    render(
      <>
        <Tooltip
          data-testid={defaultProps.testId}
          triggerElement={defaultProps.triggerElement}
          id={defaultProps.id}
        >
          Learn more in <a href="https://www.staples.com">Staples Help Center</a>.
        </Tooltip>
        <button>Next focus target</button>
      </>
    )

    const trigger = screen.getByText('Card Example')

    await act(async () => {
      await userEvent.tab()
    })
    expect(trigger).toHaveFocus()

    const link = await screen.findByRole('link', {
      name: 'Staples Help Center',
    })
    expect(trigger).toHaveAttribute('aria-controls', `${defaultProps.id}-content`)
    expect(screen.getByRole('dialog', { name: 'Card Example' })).toContainElement(link)

    await act(async () => {
      await userEvent.tab()
    })
    expect(link).toHaveFocus()
    expect(screen.getByText(/Learn more in/i)).toBeVisible()

    await act(async () => {
      await userEvent.tab()
    })
    expect(screen.queryByRole('link', { name: 'Staples Help Center' })).not.toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Next focus target' })).toHaveFocus()

    await waitFor(() => {
      expect(screen.queryByRole('link', { name: 'Staples Help Center' })).not.toBeInTheDocument()
    })
  })

  it('preserves visible trigger text as the accessible name', () => {
    render(
      <Tooltip
        ariaLabel="More details"
        data-testid={defaultProps.testId}
        triggerElement={<div>Card Example</div>}
        id={defaultProps.id}
        _isRunFromSnapshotTest
      >
        {defaultProps.children}
      </Tooltip>
    )

    const trigger = screen.getByRole('button', { name: 'Card Example' })
    expect(trigger).not.toHaveAttribute('aria-label')
  })

  it('uses ariaLabel as the accessible name for icon-only triggers', () => {
    render(
      <Tooltip
        ariaLabel="More information"
        data-testid={defaultProps.testId}
        triggerElement={(
          <span>
            <svg aria-hidden="true" />
          </span>
        )}
        id={defaultProps.id}
        _isRunFromSnapshotTest
      >
        {defaultProps.children}
      </Tooltip>
    )

    expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument()
  })

  it('ada-functional: does not force native input triggers to use a button role', () => {
    render(
      <Tooltip
        ariaLabel="More details"
        data-testid={defaultProps.testId}
        triggerElement={<input aria-label="Tooltip input" />}
        id={defaultProps.id}
        _isRunFromSnapshotTest
      >
        {defaultProps.children}
      </Tooltip>
    )

    expect(screen.getByLabelText('Tooltip input')).not.toHaveAttribute('role', 'button')
  })

  it('axe-core: Tooltip open with link content', async () => {
    render(
      <>
        <Tooltip
          data-testid={defaultProps.testId}
          triggerElement={defaultProps.triggerElement}
          id={defaultProps.id}
        >
          Learn more in <a href="https://www.staples.com">Staples Help Center</a>.
        </Tooltip>
        <button>Next focus target</button>
      </>
    )

    await act(async () => {
      await userEvent.tab()
    })

    await screen.findByRole('link', {
      name: 'Staples Help Center',
    })

    const results = await axeCore(document.body, {
      rules: {
        region: { enabled: false },
      },
    })
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: prevents Space activation from scrolling the page on non-native triggers', async () => {
    render(
      <Tooltip
        data-testid={defaultProps.testId}
        triggerElement={defaultProps.triggerElement}
        id={defaultProps.id}
        _isRunFromSnapshotTest
      >
        {defaultProps.children}
      </Tooltip>
    )

    const trigger = screen.getByText('Card Example')

    await act(async () => {
      await userEvent.tab()
    })

    expect(fireEvent.keyDown(trigger, { key: ' ' })).toBe(false)
  })

  it('ada-functional: does not prevent Space on text input triggers', () => {
    render(
      <Tooltip
        data-testid={defaultProps.testId}
        triggerElement={<input aria-label="Tooltip input" />}
        id={defaultProps.id}
        _isRunFromSnapshotTest
      >
        {defaultProps.children}
      </Tooltip>
    )

    expect(
      fireEvent.keyDown(screen.getByLabelText('Tooltip input'), { key: ' ' })
    ).toBe(true)
  })

  // it('triggers on hover of children and hide after 200ms on unhover', async () => {
  //   render(
  //     <Tooltip
  //       data-testid={defaultProps.testId}
  //       triggerElement={defaultProps.triggerElement}
  //       id={defaultProps.id}
  //       behavior={defaultProps.behavior}
  //       _isRunFromSnapshotTest
  //     >
  //       {defaultProps.children}
  //     </Tooltip>
  //   );
    
  //   // Hover over the correct trigger
  //   userEvent.hover(screen.getByTestId(defaultProps.testId).firstChild);
    
  //   // Wait for tooltip to be **visible**, not just present
  //   await waitFor(() => {
  //     const elements = screen.getAllByText('Tooltip text');
  //     expect(elements[0]).toBeVisible();
  //     return elements;
  //   });
    
  //   // Unhover and ensure tooltip disappears
  //   userEvent.unhover(screen.getByTestId(defaultProps.testId).firstChild);
  //   await waitFor(() => expect(screen.queryAllByText('Tooltip text').length).toBe(0), { timeout: 1000 });
  // })
})

// Constants
const defaultProps = {
  children: 'Tooltip text',
  testId: 'tooltip',
  triggerElement: <div>Card Example</div>,
  id: 'tooltip',
  openModal: true,
  behavior: 'float',
}
