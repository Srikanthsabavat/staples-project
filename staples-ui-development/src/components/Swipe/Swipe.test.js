import { render, screen, fireEvent } from '@testing-library/react'
import React, { act } from 'react'
import { Swipe } from './Swipe'

describe('Swipe', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers()
    })
    jest.useRealTimers()
  })

  it('axe-core: Swipe', async () => {
    jest.useRealTimers()
    const { container } = render(
      <Swipe>
        <button>Swipe action</button>
      </Swipe>
    )

    const results = await axeCore(container)
    jest.useFakeTimers()
    expect(results.violations).toHaveLength(0)
  })

  it('calls onSwipeForward when swiped left', () => {
    const onSwipeForward = jest.fn()
    render(
      <Swipe onSwipeForward={onSwipeForward}>
        <div data-testid="swipeable-child" />{' '}
      </Swipe>
    )

    const swipeableElement = screen.getByTestId('swipeable-child')
    fireEvent.touchStart(swipeableElement, {
      touches: [{ clientX: 0, clientY: 0 }],
    })
    fireEvent.touchMove(swipeableElement, {
      touches: [{ clientX: -100, clientY: 0 }],
    })
    fireEvent.touchEnd(swipeableElement)
    act(() => {
      jest.runOnlyPendingTimers()
    })

    expect(onSwipeForward).toHaveBeenCalledTimes(1)
  })

  it('calls onSwipeBack when swiped right', () => {
    const onSwipeBack = jest.fn()
    render(
      <Swipe onSwipeBack={onSwipeBack}>
        <div data-testid="swipeable-child" />
      </Swipe>
    )
  
    const swipeableElement = screen.getByTestId('swipeable-child')
    fireEvent.touchStart(swipeableElement, {
      touches: [{ clientX: 0, clientY: 0 }],
    })
    fireEvent.touchMove(swipeableElement, {
      touches: [{ clientX: 10, clientY: 0 }],
    })
    fireEvent.touchMove(swipeableElement, {
      touches: [{ clientX: 20, clientY: 0 }],
    })
    fireEvent.touchMove(swipeableElement, {
      touches: [{ clientX: 30, clientY: 0 }],
    })
    fireEvent.touchMove(swipeableElement, {
      touches: [{ clientX: 40, clientY: 0 }],
    })
    fireEvent.touchEnd(swipeableElement)
    act(() => {
      jest.runOnlyPendingTimers()
    })
  
    expect(onSwipeBack).toHaveBeenCalledTimes(1)
  })

  it('does not call onSwipeForward or onSwipeBack for vertical swipe', () => {
    const onSwipeForward = jest.fn()
    const onSwipeBack = jest.fn()
    render(
      <Swipe
        onSwipeForward={onSwipeForward}
        onSwipeBack={onSwipeBack}
      >
        <div data-testid="swipeable-child" />{' '}
      </Swipe>
    )

    const swipeableElement = screen.getByTestId('swipeable-child')
    fireEvent.touchStart(swipeableElement, {
      touches: [{ clientX: 0, clientY: 0 }],
    })
    fireEvent.touchMove(swipeableElement, {
      touches: [{ clientX: 0, clientY: 100 }],
    })
    fireEvent.touchEnd(swipeableElement)

    expect(onSwipeForward).not.toHaveBeenCalled()
    expect(onSwipeBack).not.toHaveBeenCalled()
  })
})
