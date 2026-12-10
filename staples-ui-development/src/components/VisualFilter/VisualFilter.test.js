import { cleanup } from '@testing-library/react'
import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { VisualFilter } from './VisualFilter'

// Polyfill ResizeObserver so measurement effects don't short-circuit in tests
beforeAll(() => {
  global.ResizeObserver =
    global.ResizeObserver ||
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
})

describe('VisualFilter', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <VisualFilter>
        <VisualFilter.Item
          label="33 Reams"
          url="/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true"
        />
      </VisualFilter>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: VisualFilter', async () => {
    const { container } = render(
      <VisualFilter>
        <VisualFilter.Item
          label="33 Reams"
          url="/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&isVF=true"
        />
      </VisualFilter>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: triggers on keypress of visualFilter', () => {
    const callback = jest.fn()
    render(
      <VisualFilter>
        <VisualFilter.Item
          label="33 Reams"
          url="/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true"
          onClickHandler={callback}
        />
      </VisualFilter>
    )
    // Include elements hidden from the a11y tree (wrapped by aria-hidden/inert)
    const links = screen.getAllByRole('link', { hidden: true })
    fireEvent.keyDown(links[0], { key: 'Enter', keyCode: 13 })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('accepts and triggers onClickHandler of visualFilter', () => {
    const callback = jest.fn()
    render(
      <VisualFilter>
        <VisualFilter.Item
          label="3 Reams"
          url="/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true"
          onClickHandler={callback}
        />
        <VisualFilter.Item
          label="4 Reams"
          url="/paper/directory_paper?fids=Number%21of%21Reams_3A_223-Ream_22&icid%3Asearch%3Avisual%3Afilter=&isVF=true"
          onClickHandler={callback}
        />
      </VisualFilter>
    )
    // Include hidden a11y nodes so descendants under aria-hidden are found
    const links = screen.getAllByRole('link', { hidden: true })
    fireEvent.click(links[0])
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })
})
