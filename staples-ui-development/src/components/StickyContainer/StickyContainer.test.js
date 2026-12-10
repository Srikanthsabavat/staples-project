import {
  render,
  screen,
  waitFor,
  fireEvent,
  cleanup,
  act,
} from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { StickyContainer } from './StickyContainer'

describe('Sticky Container', () => {
  beforeAll(() => {
    global.IntersectionObserver = class IntersectionObserver {
      constructor(callback, options) {
        this.callback = callback
        this.options = options
        this.elements = new Set()
        global.__lastObserverInstance = this // Store the last created observer for tests
      }
  
      observe(element) {
        this.elements.add(element)
        // Initially trigger observer when first observed
        // this.callback([{ target: element, isIntersecting: true, boundingClientRect: { y: 0 } }]);
      }
  
      unobserve(element) {
        this.elements.delete(element)
      }
  
      disconnect() {
        this.elements.clear()
      }
  
      trigger(entries) {
        this.callback(entries)
      }
    }
  })
  afterEach(() => {
    cleanup()
  })
  const { getByTestId, getByText } = screen

  it('Renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <StickyContainer>{defaultProps.children}</StickyContainer>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: StickyContainer', async () => {
    const { container } = render(
      <StickyContainer data-testid={defaultProps.testId}>
        {defaultProps.children}
      </StickyContainer>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('Should render without required prop', () => {
    render(
      <StickyContainer data-testid={defaultProps.testId}>
        {defaultProps.children}
      </StickyContainer>
    )
    expect(getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('Displays content provided', () => {
    render(
      <StickyContainer data-testid={defaultProps.testId}>
        {defaultProps.children}
      </StickyContainer>
    )
    expect(getByText(defaultProps.children)).toBeTruthy()
  })

  it('Render component with topMargin prop', () => {
    render(
    <StickyContainer
      data-testid={defaultProps.testId}
      topMargin={10}
    >
        {defaultProps.children}
      </StickyContainer>
    )
    const testElement = screen.getByTestId(defaultProps.testId)

    const observerInstance = global.__lastObserverInstance

    // Ensure observer is functional: Trigger it manually
    expect(observerInstance).toBeDefined() // Ensure observer exists
  
    // Ensure initial state before scrolling
    expect(testElement).toHaveStyle('position: static')
  
    act(() => {
      observerInstance.trigger([{ target: testElement, isIntersecting: false, boundingClientRect: { y: -100 } }])
    })

    expect(testElement).toHaveStyle('margin-top: 10px')
  })

  it('Render component with backgroundColor prop', () => {
    render(
      <StickyContainer
        data-testid={defaultProps.testId}
        backgroundColor="color_red_200"
      >
        {defaultProps.children}
      </StickyContainer>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle(
      'background-color: #F8CAC3'
    )
  })
  it('Render component with stickToAbove prop with boxShadow', async () => {
    render(
      <StickyContainer
        data-testid={defaultProps.testId}
        stickToAbove={true}
        boxShadow={true}
      >
        {defaultProps.children}
      </StickyContainer>
    )
  
    const testElement = screen.getByTestId(defaultProps.testId)

    const observerInstance = global.__lastObserverInstance

    // Ensure observer is functional: Trigger it manually
    expect(observerInstance).toBeDefined() // Ensure observer exists
  
    // Ensure initial state before scrolling
    expect(testElement).toHaveStyle('position: static')

    act(() => {
      fireEvent.scroll(window, { target: { scrollY: 100, pageYOffset: 1 } })
    })
  
    act(() => {
      observerInstance.trigger([{ target: testElement, isIntersecting: false, boundingClientRect: { y: -100 } }])
    })
  
    await waitFor(() => expect(testElement).toHaveStyle('position: fixed'))
  
    expect(testElement).toHaveStyle('box-shadow: 0 13px 21px -9px rgb(0 0 0 / 20%)')
  })
  it('Render component with stickToBelow prop', async () => {
    render(
      <StickyContainer
        data-testid={defaultProps.testId}
        stickToAbove={true}
        stickToBelow={true}
        boxShadow={true}
      >
        {defaultProps.children}
      </StickyContainer>
    )
    fireEvent.scroll(window, { target: { scrollY: 100, pageYOffset: 1 } })
    expect(getByTestId(defaultProps.testId)).toHaveStyle('position: static')
    fireEvent.scroll(window, { target: { scrollY: 100, pageYOffset: 1 } })
    fireEvent.scroll(window, {
      target: { scrollY: -100, pageYOffset: -1 },
    })
    await waitFor(() => getByTestId(defaultProps.testId))
    expect(getByTestId(defaultProps.testId)).toHaveStyle('position: static')
  })

  it('functional: fixes below-only content after it has been seen and leaves it static while intersecting', async () => {
    render(
      <StickyContainer
        data-testid={defaultProps.testId}
        stickToAbove={false}
        stickToBelow
        bottomMargin={12}
        height={24}
      >
        {defaultProps.children}
      </StickyContainer>
    )
    const testElement = screen.getByTestId(defaultProps.testId)
    const observerInstance = global.__lastObserverInstance

    act(() => {
      observerInstance.trigger([
        {
          target: testElement,
          isIntersecting: true,
          boundingClientRect: { y: -1 },
        },
      ])
    })
    expect(testElement).toHaveStyle('position: static')

    await waitFor(() => expect(global.__lastObserverInstance).not.toBe(observerInstance))
    const updatedObserverInstance = global.__lastObserverInstance

    act(() => {
      updatedObserverInstance.trigger([
        {
          target: testElement,
          isIntersecting: false,
          boundingClientRect: { y: 10 },
        },
      ])
    })

    await waitFor(() => expect(testElement).toHaveStyle('position: fixed'))
    expect(testElement).toHaveStyle('margin-bottom: 12px')
  })

  it('functional: unobserves the spacer on cleanup', () => {
    const { unmount } = render(
      <StickyContainer data-testid={defaultProps.testId}>
        {defaultProps.children}
      </StickyContainer>
    )
    const observerInstance = global.__lastObserverInstance
    const disconnect = jest.spyOn(observerInstance, 'disconnect')

    unmount()

    expect(disconnect).toHaveBeenCalled()
  })
})

// Constants
const defaultProps = {
  children: 'Test content 12345',
  testId: 'sticky1',
}
