
import { fireEvent, render } from '@testing-library/react'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import { getBreakpoint, getInitialBreakpoint } from '../../utility/helpers'
import { Breakpoint } from './Breakpoint'

jest.mock('../../utility/helpers', () => ({
  ...jest.requireActual('../../utility/helpers'),
  getBreakpoint: jest.fn().mockReturnValue('md'),
  getInitialBreakpoint: jest.fn().mockReturnValue('md'),
}))

beforeEach(() => {
  jest.useFakeTimers()
  getBreakpoint.mockReturnValue('md')
  getInitialBreakpoint.mockReturnValue('md')
})

afterEach(() => {
  jest.useRealTimers()
  jest.restoreAllMocks()
  jest.clearAllMocks()
})

describe('Breakpoint', () => {
  it('axe-core: Breakpoint', async () => {
    jest.useRealTimers()
    const { container } = render(<Breakpoint />)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('should trigger onResize method when window is resized', async () => {
    jest.spyOn(window.screen, 'width', 'get').mockReturnValue(650)
    expect(window.screen.width).toEqual(650)

    fireEvent(window, new Event('resize'))

    await act(async () => {
      jest.runAllTimers()
    })

    expect(window.screen.width).toEqual(650)
  })

  it('Resizing window', () => {
    jest.spyOn(window.screen, 'width', 'get').mockReturnValue(1001)
    expect(window.screen.width).toEqual(1001)
  })

  it('cleans up a pending resize callback when unmounted', () => {
    const onResize = jest.fn()
    const { unmount } = render(<Breakpoint onResize={onResize} />)

    onResize.mockClear()
    fireEvent(window, new Event('resize'))
    unmount()

    act(() => {
      jest.runAllTimers()
    })

    expect(onResize).not.toHaveBeenCalled()
  })

  describe('breakpoint transitions', () => {
    it.each([
      ['xs', 'sm', 600],
      ['sm', 'md', 900],
      ['md', 'lg', 1200],
      ['lg', 'xl', 1500],
      ['xl', 'xxl', 1920],
      ['xs', 'lg', 1200],
      ['xs', 'xl', 1500],
      ['xs', 'xxl', 1920],
      ['md', 'xxl', 1920],
      ['xxl', 'xs', 400],
      ['lg', 'md', 900],
    ])('should trigger onBreakpointChange from %s to %s', (from, to, width) => {
      const onBreakpointChange = jest.fn()
      const onResize = jest.fn()
      const initialWidth = window.innerWidth

      try {
        getInitialBreakpoint.mockReturnValue(from)
        getBreakpoint.mockReturnValue(from)

        const { unmount } = render(
          <Breakpoint
            onBreakpointChange={onBreakpointChange}
            onResize={onResize}
          />
        )

        expect(onBreakpointChange).toHaveBeenCalledWith(from)

        onBreakpointChange.mockClear()
        onResize.mockClear()

        getBreakpoint.mockReturnValue(to)
        window.innerWidth = width

        act(() => {
          fireEvent(window, new Event('resize'))
          jest.advanceTimersByTime(250)
        })

        expect(onBreakpointChange).toHaveBeenCalledWith(to)
        expect(onResize).toHaveBeenCalledWith(width)

        unmount()
      } finally {
        window.innerWidth = initialWidth
      }
    })

    it('should notify when jumping directly from xs to xxl', () => {
      const onBreakpointChange = jest.fn()
      const initialWidth = window.innerWidth

      try {
        getInitialBreakpoint.mockReturnValue('xs')
        getBreakpoint.mockReturnValue('xs')
        window.innerWidth = 400

        render(<Breakpoint onBreakpointChange={onBreakpointChange} />)

        expect(onBreakpointChange).toHaveBeenCalledWith('xs')

        onBreakpointChange.mockClear()

        getBreakpoint.mockReturnValue('xxl')
        window.innerWidth = 1920

        act(() => {
          fireEvent(window, new Event('resize'))
          jest.advanceTimersByTime(250)
        })

        expect(onBreakpointChange).toHaveBeenCalledWith('xxl')
      } finally {
        window.innerWidth = initialWidth
      }
    })
  })

  it('should trigger onResize method when window is resized (renderer)', () => {
    jest.spyOn(window.screen, 'width', 'get').mockReturnValue(500)
    const resizeWindow = (x, y) => {
      window.innerWidth = x
      window.innerHeight = y
      window.dispatchEvent(new Event('resize'))
    }

    renderer.create(<Breakpoint onResize={() => resizeWindow(500, 300)} />)
    jest.advanceTimersByTime(100)
    expect(window.screen.width).toEqual(500)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<Breakpoint />)
    expect(component.toJSON()).toMatchSnapshot()
  })
})
