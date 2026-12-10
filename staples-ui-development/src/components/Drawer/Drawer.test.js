import {
  render,
  screen,
  cleanup,
  fireEvent,
  waitFor,
  // getByText,
} from '@testing-library/react'
import React from 'react'
import { act } from 'react'
import renderer from 'react-test-renderer'
import { LoremIpsum } from '../../doc-components/LoremIpsum'
import CogIcon from '../../icons/cog'
import { Button } from '../Button/Button'

import { Drawer } from './Drawer'

const DrawerEle = () => (
  <>
    <Drawer.Trigger>
      <Button
        variant="primary"
        data-test="btnID"
        label="focusButton"
      >
        Drawer Trigger New
      </Button>
    </Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Title headerBg="white">
        <span>
          <CogIcon
            size={20}
            color="color_text_brand"
          />
        </span>
        <div>Drawer title which may be long</div>
        <Drawer.Close />
      </Drawer.Title>
      <Drawer.StickyHeader>Sticky Header content</Drawer.StickyHeader>
      <Drawer.Body>
        <LoremIpsum />
      </Drawer.Body>
      <Drawer.Footer>
        <Button variant="primary">Footer</Button>
      </Drawer.Footer>
    </Drawer.Content>
  </>
)

describe('Drawer', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<Drawer {...defaultProps} />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Drawer', async () => {
    const ref = React.createRef()
    render(
      <Drawer
        ref={ref}
        arialabel="Drawer title which may be long"
      >
        <DrawerEle />
      </Drawer>
    )
    act(() => ref.current.open())
    await screen.findByLabelText('Drawer title which may be long, dialog, close')

    const results = await axeCore(document.body, {
      rules: {
        'color-contrast': { enabled: false },
        region: { enabled: false },
      },
    })
    expect(results.violations).toHaveLength(0)
  })

  it('should open the drawer when open() is called', () => {
    const ref = React.createRef()
    const { queryByText } = render(
      <Drawer ref={ref}>
        <DrawerEle />
      </Drawer>
    )
    act(() => ref.current.open())
    expect(queryByText('Drawer Trigger New')).toBeVisible()
  })

  it('should close the drawer when close() is called', async () => {
    const ref = React.createRef()
    render(
      <Drawer ref={ref}>
        <DrawerEle />
      </Drawer>
    )
    act(() => ref.current.open())
    await waitFor(() =>
      expect(document.getElementById('drawer-0')).toHaveAttribute('aria-hidden', 'false')
    )
    act(() => ref.current.close())
    expect(document.getElementById('drawer-0')).toHaveAttribute('aria-hidden', 'true')
  })

  it('ada-functional: should focus the drawer when focus() is called', async () => {
    const ref = React.createRef()
    render(
      <>
        <Drawer ref={ref}>
          <DrawerEle />
        </Drawer>
      </>
    )
    act(() => ref.current.open())
    await screen.findByLabelText(', dialog, close')
    act(() => ref.current.focus())
    expect(screen.getByLabelText(', dialog, close')).toHaveFocus()
  })

  it('ada-functional: should focus back on interative element after the drawer close', () => {
    const ref = React.createRef()
    const focusOnClose = React.createRef()
    render(
      <>
        <Drawer
          ref={ref}
          focusOnClose={focusOnClose}
        >
          <DrawerEle />
        </Drawer>
        <Button
          variant="primary"
          ref={focusOnClose}
          label="focusReturn"
        >
          focusButton
        </Button>
      </>
    )
    act(() => ref.current.close())
    expect(screen.getByLabelText('focusReturn')).toHaveFocus()
  })

  it('should fires onClose method on drawer when closed', () => {
    const ref = React.createRef()
    const onCloseCallBack = jest.fn()
    jest.useFakeTimers()
    const { queryByText } = render(
      <Drawer
        ref={ref}
        onClose={onCloseCallBack}
        arialabel="Drawer title which may be long"
      >
        <DrawerEle />
      </Drawer>
    )
    act(() => ref.current.open())
    act(() => ref.current.close())

    act(() => {
      jest.advanceTimersByTime(1000)
    })

    expect(
      queryByText('Drawer title which may be long')
    ).not.toBeInTheDocument()
  })

  it('should prevent preventCloseCallback method when preventClose prop is true', () => {
    const ref = React.createRef()
    const preventCloseCallback = jest.fn()
    const { queryByText } = render(
      <Drawer
        ref={ref}
        preventClose={true}
        preventCloseCallback={preventCloseCallback}
      >
        <DrawerEle />
      </Drawer>
    )
    act(() => ref.current.open())
    act(() => ref.current.focus())
    act(() => ref.current.close())
    expect(queryByText('Drawer title which may be long')).toBeInTheDocument()
  })

  it('should check close button clicked', () => {
    const ref = React.createRef()
    const { queryByText } = render(
      <div data-testid={defaultProps.testId}>
        <Drawer ref={ref}>
          <DrawerEle />
        </Drawer>
      </div>
    )
    act(() => ref.current.open())
    const button = screen.getByLabelText(', dialog, close')
    fireEvent.click(button)
    fireEvent.keyDown(button, { key: 'Enter', keyCode: 13 })
    expect(queryByText('Drawer title which may be long')).toBeInTheDocument()
  })

  it('should check previous button clicked', () => {
    const ref = React.createRef()
    const backCallback = jest.fn()
    render(
      <Drawer
        ref={ref}
        backText="Previous"
        backCallback={backCallback}
      >
        <DrawerEle />
      </Drawer>
    )
    act(() => ref.current.open())
    const button = screen.getByLabelText('Previous')
    fireEvent.click(button)
    fireEvent.keyDown(button, { key: 'Enter', keyCode: 13 })
    expect(backCallback).toHaveBeenCalled()
    expect(backCallback).toHaveBeenCalledTimes(1)
  })

  it('should drawer triggered', () => {
    const ref = React.createRef()
    const { queryByText } = render(
      <Drawer ref={ref}>
        <DrawerEle />
      </Drawer>
    )
    act(() => ref.current.open())
    act(() => ref.current.close())
    const button = screen.getByLabelText('focusButton')
    fireEvent.click(button)
    expect(queryByText('Drawer title which may be long')).toBeInTheDocument()
  })

  it('functional: calls open, error, and force-close paths', () => {
    const ref = React.createRef()
    const onOpen = jest.fn()
    const errorOnClose = jest.fn()
    jest.useFakeTimers()

    render(
      <Drawer
        ref={ref}
        onOpen={onOpen}
        showError={false}
        errorOnClose={errorOnClose}
      >
        <DrawerEle />
      </Drawer>
    )

    act(() => ref.current.open({ isSecondary: true }))
    expect(onOpen).toHaveBeenCalled()

    act(() => ref.current.close())
    expect(errorOnClose).toHaveBeenCalled()
    expect(document.getElementById('drawer-0')).toHaveAttribute('aria-hidden', 'false')

    act(() => ref.current.forceClose('close'))
    act(() => {
      jest.advanceTimersByTime(600)
    })

    expect(document.getElementById('drawer-0')).not.toBeInTheDocument()
    jest.useRealTimers()
  })

  it('functional: closes all drawers from a secondary close button', () => {
    const primaryRef = React.createRef()
    const secondaryRef = React.createRef()
    render(
      <>
        <Drawer
          ref={primaryRef}
          id="primary-drawer"
          arialabel="Primary"
        >
          <DrawerEle />
        </Drawer>
        <Drawer
          ref={secondaryRef}
          id="secondary-drawer"
          arialabel="Secondary"
        >
          <DrawerEle />
        </Drawer>
      </>
    )

    act(() => primaryRef.current.open())
    act(() => secondaryRef.current.open({ isSecondary: true }))

    fireEvent.click(screen.getByLabelText('Secondary, dialog, close'))

    expect(document.getElementById('primary-drawer')).toHaveAttribute('aria-hidden', 'true')
    expect(document.getElementById('secondary-drawer')).toHaveAttribute('aria-hidden', 'true')
  })

  it('ada-functional: escape closes unless another popup is expanded', () => {
    const ref = React.createRef()
    render(
      <>
        <button aria-expanded="true">Expanded popup</button>
        <Drawer ref={ref}>
          <DrawerEle />
        </Drawer>
      </>
    )

    act(() => ref.current.open())
    const dialog = screen.getByRole('dialog')
    fireEvent.keyDown(dialog, { key: 'Escape', keyCode: 27 })
    expect(dialog).toHaveAttribute('aria-hidden', 'false')

    screen.getByText('Expanded popup').setAttribute('aria-expanded', 'false')
    fireEvent.keyDown(dialog, { key: 'Escape', keyCode: 27 })
    expect(dialog).toHaveAttribute('aria-hidden', 'true')
  })

  it('functional: body scroll end callback and scrollBackToTop are applied', () => {
    const ref = React.createRef()
    const scrollEndCallback = jest.fn()
    render(
      <Drawer
        ref={ref}
        scrollBackToTop
        scrollEndCallback={scrollEndCallback}
      >
        <DrawerEle />
      </Drawer>
    )

    act(() => ref.current.open())
    const body = document.getElementById('drawer-0-body')
    Object.defineProperty(body, 'scrollHeight', { configurable: true, value: 100 })
    Object.defineProperty(body, 'offsetHeight', { configurable: true, value: 80 })
    Object.defineProperty(body, 'scrollTop', { configurable: true, value: 20 })

    fireEvent.scroll(body)

    expect(scrollEndCallback).toHaveBeenCalled()
  })
})

// Constants
const defaultProps = {
  testId: 'test-drawer',
  children: 'Drawer content',
}
