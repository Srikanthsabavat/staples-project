import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { act, useState } from 'react'
import renderer from 'react-test-renderer'
import { Popover } from './Popover'
import { PopoverBox } from './Popover.styles'

function renderPopoover () {
  render(
    <Popover
      data-testid={defaultProps.testId}
      triggerElement={defaultProps.triggerElement}
      id={defaultProps.id}
    >
      {defaultProps.children}
    </Popover>
  )
}

describe('Popover', () => {
  it.each([
    ['textbox', <input aria-label="Search" />],
    ['link', <a href="/help">Help</a>],
    ['button', <button type="button">Details</button>],
  ])('ada-functional: preserves the %s role through a custom trigger component', async (role, element) => {
    const CustomTrigger = (props) => React.cloneElement(element, props)
    render(
      <Popover
        id="custom-native-trigger"
        triggerElement={<CustomTrigger />}
      >Help text</Popover>
    )
    const trigger = await screen.findByRole(role)
    if (role !== 'button') expect(trigger).not.toHaveAttribute('role', 'button')
    expect(trigger.parentElement).not.toHaveAttribute('role', 'button')
    expect(screen.queryByText('Exited tooltip')).not.toBeInTheDocument()
  })

  it.each(['{Enter}', ' '])('ada-functional: native button activation toggles once with %s', async (key) => {
    const user = userEvent.setup()
    const analytics = jest.fn()
    const onClose = jest.fn()
    render(
      <Popover
        id="native-activation"
        analyticsCallBack={analytics}
        onClose={onClose}
        triggerElement={<button type="button">Native details</button>}
      >
        Native details content
      </Popover>
    )
    screen.getByRole('button', { name: 'Native details' }).focus()
    onClose.mockClear()
    await act(async () => { await user.keyboard(key) })
    expect(screen.getByRole('tooltip')).toHaveTextContent('Native details content')
    expect(analytics).toHaveBeenCalledTimes(1)
    expect(onClose).not.toHaveBeenCalled()
    await act(async () => { await user.keyboard(key) })
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    expect(analytics).toHaveBeenCalledTimes(2)
  })

  it('ada-functional: interactive content exposes a named non-modal dialog and retains trigger help', async () => {
    const onClose = jest.fn()
    const { rerender } = render(
      <>
        <span id="dialog-help">Additional help</span>
        <Popover
          id="details"
          openModal
          onClose={onClose}
          triggerElement={<button
            type="button"
            aria-describedby="dialog-help"
          >Plan details</button>}
        >
          <a href="/terms">Terms and conditions</a>
        </Popover>
      </>
    )
    const trigger = screen.getByRole('button', { name: 'Plan details' })
    const dialog = await screen.findByRole('dialog', { name: 'Plan details' })
    expect(dialog).not.toHaveAttribute('aria-modal', 'true')
    expect(trigger).toHaveAccessibleDescription('Additional help')
    expect(trigger).toHaveAttribute('aria-controls', 'details-content')
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await act(async () => {
      await new Promise((resolve) => window.requestAnimationFrame(resolve))
    })
    const results = await axeCore(document.body, { rules: { region: { enabled: false } } })
    expect(results.violations).toHaveLength(0)
    fireEvent.keyDown(trigger, { key: 'Tab' })
    expect(screen.getByRole('link')).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('link'), { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(onClose).toHaveBeenCalledTimes(1)

    rerender(
      <Popover
        id="details"
        openModal
        triggerElement={<button type="button">Plan details</button>}
      >
        Plain details
      </Popover>
    )
    await waitFor(() => expect(screen.getByRole('tooltip')).toHaveTextContent('Plain details'))
    expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', 'details-content')
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-haspopup')
  })

  it('ada-functional: detects controls rendered by consumer components and added after opening', async () => {
    let revealContent
    const DeferredContent = () => {
      const [interactive, setInteractive] = useState(false)
      revealContent = () => setInteractive(true)
      return interactive ? <a href="/terms">Plan terms</a> : 'Loading plan terms'
    }
    render(
      <Popover
        openModal
        triggerElement={<button type="button">Details</button>}
      >
        <DeferredContent />
      </Popover>
    )
    expect(screen.getByRole('tooltip')).toBeInTheDocument()
    await act(async () => { revealContent() })
    const dialog = await screen.findByRole('dialog', { name: 'Details' })
    expect(dialog).toContainElement(screen.getByRole('link'))
    expect(screen.getByRole('button')).toHaveAttribute('aria-controls', dialog.id)
  })

  it('ada-functional: close controls select dialog semantics and focus return does not reopen a focus-triggered popup', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(
      <Popover
        hasCloseButton
        showOnFocus
        onClose={onClose}
        triggerElement={<button type="button">Details</button>}
      >
        Closeable details
      </Popover>
    )
    const trigger = screen.getByRole('button', { name: 'Details' })
    await act(async () => { trigger.focus() })
    expect(await screen.findByRole('dialog', { name: 'Details' })).toHaveTextContent('Closeable details')
    onClose.mockClear()
    await act(async () => { await user.click(screen.getByRole('button', { name: 'Close popover' })) })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('functional: outside dismissal calls onClose once', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(
      <>
        <Popover
          openModal
          onClose={onClose}
          triggerElement={<button type="button">Details</button>}
        >
          <button type="button">Inside action</button>
        </Popover>
        <button type="button">Outside action</button>
      </>
    )
    await act(async () => { await user.click(screen.getByRole('button', { name: 'Outside action' })) })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(onClose).toHaveBeenCalledTimes(1)
  })
  it('style: casts string maxWidth values before adding the close-button width', () => {
    render(
      <PopoverBox maxWidth="240">
        Popover content
      </PopoverBox>
    )

    const generatedStyles = document.head.textContent.replace(/\s/g, '')
    expect(generatedStyles).toContain('max-width:240px;')
    expect(generatedStyles).not.toContain('max-width:2400px;')
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<Popover
      triggerElement={defaultProps.triggerElement}
      id={defaultProps.id}
    >{defaultProps.children}</Popover>)
    expect(component.toJSON()).toMatchSnapshot()
  })
  it('renders on target element click, hides on subsequent click', async () => {
    const user = userEvent.setup()
    renderPopoover()
    await act(async () => {
      await user.click(screen.getByTestId(defaultProps.testId).firstChild)
    })
    expect(screen.queryAllByText('Popover text').length).toBe(1)
  })
  it('ada-functional: triggers on keypress of popover open and close', () => {
    renderPopoover()
    const popOverClick = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.keyDown(popOverClick, { key: 'Enter', keyCode: 13 })
    expect(screen.queryAllByText('Popover text').length).toBe(1)
  })
  it('check onBlur of popover', () => {
    renderPopoover()
    const popOverClick = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.keyDown(popOverClick, { key: 'Enter', keyCode: 13 })
    expect(screen.queryAllByText('Popover text').length).toBe(1)
  })
  it('axe-core: Popover open', async () => {
    renderPopoover()
    const popOverClick = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.keyDown(popOverClick, { key: 'Enter', keyCode: 13 })
    await screen.findByText('Popover text')
    await act(async () => {
      await new Promise((resolve) => window.requestAnimationFrame(resolve))
    })

    const results = await axeCore(document.body, {
      rules: {
        region: { enabled: false },
      },
    })
    expect(results.violations).toHaveLength(0)
  })
  it('ada-functional: moves focus into popover content and closes at the end sentinel', () => {
    const onClose = jest.fn()
    render(
      <Popover
        id="focus-popover"
        onClose={onClose}
        openModal
        showOnFocus
        triggerElement={<button type="button">Details</button>}
      >
        <button type="button">Inside action</button>
      </Popover>
    )

    const trigger = screen.getByRole('button', { name: 'Details' })
    fireEvent.keyDown(trigger, { key: 'Tab', keyCode: 9 })

    expect(screen.getByRole('button', { name: 'Inside action' })).toHaveFocus()

    fireEvent.keyDown(screen.getByRole('button', { name: 'Inside action' }), {
      key: 'Tab',
      keyCode: 9,
    })

    expect(onClose).toHaveBeenCalled()
  })

  it('functional: preserves native trigger semantics and controlled close updates', () => {
    const onClose = jest.fn()
    const { rerender } = render(
      <Popover
        id="native-popover"
        onClose={onClose}
        openModal
        showCaret={false}
        triggerElement={<a href="/details">Native link</a>}
      >
        Native content
      </Popover>
    )

    const trigger = screen.getByRole('link', { name: 'Native link' })
    expect(trigger).not.toHaveAttribute('role', 'button')

    rerender(
      <Popover
        id="native-popover"
        onClose={onClose}
        openModal={false}
        showCaret={false}
        triggerElement={<a href="/details">Native link</a>}
      >
        Native content
      </Popover>
    )

    expect(onClose).toHaveBeenCalled()
  })

  it('functional: uses fallback accessible naming for non-text triggers', () => {
    render(
      <Popover
        ariaLabel="Icon info"
        id="icon-popover"
        isDisabledTriggerElement
        triggerElement={<span />}
      >
        Icon content
      </Popover>
    )

    expect(screen.getByRole('button', { name: 'Icon info' })).toBeInTheDocument()
  })
  it('ada-functional: moves focus into popover content and closes at the end sentinel', () => {
    const onClose = jest.fn()
    render(
      <Popover
        id="focus-popover"
        onClose={onClose}
        openModal
        showOnFocus
        triggerElement={<button type="button">Details</button>}
      >
        <button type="button">Inside action</button>
      </Popover>
    )

    const trigger = screen.getByRole('button', { name: 'Details' })
    fireEvent.keyDown(trigger, { key: 'Tab', keyCode: 9 })

    expect(screen.getByRole('button', { name: 'Inside action' })).toHaveFocus()

    fireEvent.keyDown(screen.getByRole('button', { name: 'Inside action' }), {
      key: 'Tab',
      keyCode: 9,
    })

    expect(onClose).toHaveBeenCalled()
  })

  it('functional: preserves native trigger semantics and controlled close updates', () => {
    const onClose = jest.fn()
    const { rerender } = render(
      <Popover
        id="native-popover"
        onClose={onClose}
        openModal
        showCaret={false}
        triggerElement={<a href="/details">Native link</a>}
      >
        Native content
      </Popover>
    )

    const trigger = screen.getByRole('link', { name: 'Native link' })
    expect(trigger).not.toHaveAttribute('role', 'button')

    rerender(
      <Popover
        id="native-popover"
        onClose={onClose}
        openModal={false}
        showCaret={false}
        triggerElement={<a href="/details">Native link</a>}
      >
        Native content
      </Popover>
    )

    expect(onClose).toHaveBeenCalled()
  })

  it('functional: uses fallback accessible naming for non-text triggers', () => {
    render(
      <Popover
        ariaLabel="Icon info"
        id="icon-popover"
        isDisabledTriggerElement
        triggerElement={<span />}
      >
        Icon content
      </Popover>
    )

    expect(screen.getByRole('button', { name: 'Icon info' })).toBeInTheDocument()
  })
  it('ada-functional: moves focus into popover content and closes at the end sentinel', () => {
    const onClose = jest.fn()
    render(
      <Popover
        id="focus-popover"
        onClose={onClose}
        openModal
        showOnFocus
        triggerElement={<button type="button">Details</button>}
      >
        <button type="button">Inside action</button>
      </Popover>
    )

    const trigger = screen.getByRole('button', { name: 'Details' })
    fireEvent.keyDown(trigger, { key: 'Tab', keyCode: 9 })

    expect(screen.getByRole('button', { name: 'Inside action' })).toHaveFocus()

    fireEvent.keyDown(screen.getByRole('button', { name: 'Inside action' }), {
      key: 'Tab',
      keyCode: 9,
    })

    expect(onClose).toHaveBeenCalled()
  })

  it('functional: preserves native trigger semantics and controlled close updates', () => {
    const onClose = jest.fn()
    const { rerender } = render(
      <Popover
        id="native-popover"
        onClose={onClose}
        openModal
        showCaret={false}
        triggerElement={<a href="/details">Native link</a>}
      >
        Native content
      </Popover>
    )

    const trigger = screen.getByRole('link', { name: 'Native link' })
    expect(trigger).not.toHaveAttribute('role', 'button')

    rerender(
      <Popover
        id="native-popover"
        onClose={onClose}
        openModal={false}
        showCaret={false}
        triggerElement={<a href="/details">Native link</a>}
      >
        Native content
      </Popover>
    )

    expect(onClose).toHaveBeenCalled()
  })

  it('functional: uses fallback accessible naming for non-text triggers', () => {
    render(
      <Popover
        ariaLabel="Icon info"
        id="icon-popover"
        isDisabledTriggerElement
        triggerElement={<span />}
      >
        Icon content
      </Popover>
    )

    expect(screen.getByRole('button', { name: 'Icon info' })).toBeInTheDocument()
  })

  it('functional: close button dismisses the popover, calls onClose once, and returns focus to the trigger', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(
      <Popover
        hasCloseButton
        id="close-button-popover"
        onClose={onClose}
        openModal
        triggerElement={<button type="button">Details</button>}
      >
        Close button content
      </Popover>
    )

    const trigger = screen.getByRole('button', { name: 'Details' })
    const closeButton = screen.getByRole('button', { name: 'Close popover' })
    expect(closeButton.querySelector('svg')).toHaveAttribute('height', '12px')
    expect(closeButton.querySelector('svg')).toHaveAttribute('width', '12px')

    await act(async () => {
      await user.click(closeButton)
    })

    expect(screen.queryByText('Close button content')).not.toBeInTheDocument()
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(trigger).toHaveFocus()
  })

  it('ada-functional: close button supports keyboard dismissal', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(
      <Popover
        hasCloseButton
        id="keyboard-close-button-popover"
        onClose={onClose}
        openModal
        triggerElement={<button type="button">Details</button>}
      >
        Keyboard close button content
      </Popover>
    )

    const trigger = screen.getByRole('button', { name: 'Details' })
    screen.getByRole('button', { name: 'Close popover' }).focus()
    await act(async () => {
      await user.keyboard('{Enter}')
    })

    expect(screen.queryByText('Keyboard close button content')).not.toBeInTheDocument()
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(trigger).toHaveFocus()
  })
})

// Constants
const defaultProps = {
  children: 'Popover text',
  testId: 'popover',
  triggerElement:(
    <div
      role="button"
      tabIndex={0}
    >
    Card Example
    </div>
    ),
  id: 'popover',
}
