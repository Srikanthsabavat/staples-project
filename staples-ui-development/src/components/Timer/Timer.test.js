import { cleanup, render, waitFor } from '@testing-library/react'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import { Timer } from './Timer'

describe('Timer', () => {
  let originalRequestAnimationFrame
  let originalCancelAnimationFrame

  beforeEach(() => {
    originalRequestAnimationFrame = window.requestAnimationFrame
    originalCancelAnimationFrame = window.cancelAnimationFrame
    window.requestAnimationFrame = jest.fn((callback) => {
      callback(10)
      return 1
    })
  })

  afterEach(() => {
    cleanup()
    window.requestAnimationFrame = originalRequestAnimationFrame
    window.cancelAnimationFrame = originalCancelAnimationFrame
  })

  const componentTemplate = (
    <Timer
      play={true}
      duration={2000}
      size={100}
      stroke={5}
      endCallback={() => {
      }}
    />
  )

  it('axe-core: Timer', async () => {
    const { container } = render(
      <Timer
        start={false}
        duration={2000}
        size={100}
        stroke={5}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('snapshot: renders the default countdown circle', () => {
    const component = renderer.create(componentTemplate)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('functional: calls endCallback when the elapsed count reaches the duration', async () => {
    let animationFrameCallback
    const endCallback = jest.fn()

    window.requestAnimationFrame = jest.fn((callback) => {
      animationFrameCallback = callback
      return 1
    })
    window.cancelAnimationFrame = jest.fn()

    render(
      <Timer
        start
        duration={50}
        endCallback={endCallback}
      />
    )

    act(() => {
      animationFrameCallback(0)
    })

    act(() => {
      animationFrameCallback(60)
    })

    await waitFor(() => expect(endCallback).toHaveBeenCalledTimes(1))
    expect(window.cancelAnimationFrame).toHaveBeenCalledWith(1)
  })

  it('functional: does not trigger the endCallback if start prop is false', () => {
    const endCallback = jest.fn()

    render(
      <Timer
        start={false}
        duration={5000}
        endCallback={endCallback}
      />
    )

    expect(window.requestAnimationFrame).not.toHaveBeenCalled()
    expect(endCallback).not.toHaveBeenCalled()
  })

  test('functional: updates the countdown progress when previousTimeRef.current is defined', () => {
    let animationFrameCallback

    window.requestAnimationFrame = jest.fn((callback) => {
      animationFrameCallback = callback
      return 1
    })
    window.cancelAnimationFrame = jest.fn()

    render(
      <Timer
        start
        duration={1000}
        size={100}
        stroke={5}
      />
    )

    act(() => {
      animationFrameCallback(100)
    })

    const circle = document.querySelector('circle')
    expect(circle).toHaveStyle({ strokeDashoffset: 251.32741228718345 })

    act(() => {
      // Wrap the code inside act()
      animationFrameCallback(300)
    })

    expect(circle).toHaveStyle({ strokeDashoffset: 201.06192982974676 })
  })
})
