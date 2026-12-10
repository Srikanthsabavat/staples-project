import { act, render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Toggle } from './Toggle'

describe('Toggle', () => {

  afterEach(() => {
    cleanup()
  })

  it('axe-core: Toggle', async () => {
    const { container } = render(
      <Toggle ariaLabel="Use auto reorder">
        <Toggle.Button />
        <Toggle.Text>Auto reorder</Toggle.Text>
      </Toggle>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Toggle>
        <Toggle.Button />
        <Toggle.Text>text</Toggle.Text>
      </Toggle>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('accepts and triggers onSelected', () => {
    const callback = jest.fn()
    render(<Toggle
      onSelected={callback}
    >  <Toggle.Button /> </Toggle>)

    const toggle = screen.getByRole('switch')
    fireEvent.click(toggle)
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: triggers onSelected on enter key press', () => {
    const callback = jest.fn()
    render(<Toggle
      onSelected={callback}
    >  <Toggle.Button /> </Toggle>)

    const toggle = screen.getByRole('switch')
    fireEvent.keyDown(toggle, { keyCode: 13 })
    expect(callback).toHaveBeenCalledTimes(1)
  })
  it('ada-functional: triggers onSelected on space bar key press', () => {
    const callback = jest.fn()
    render(<Toggle
      onSelected={callback}
    >  <Toggle.Button /> </Toggle>)
    const toggle = screen.getByRole('switch')
    fireEvent.keyDown(toggle, { keyCode: 32 })
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('Should be render Toggle Text', () => {
    render(<Toggle>  <Toggle.Button /> <Toggle.Text>Toggle Text</Toggle.Text> </Toggle>)
    expect(screen.getByText('Toggle Text')).toBeInTheDocument()
  })

  it('ada-functional: Should be render aria-label Text', () => {
    render(<Toggle ariaLabel="This is toggle button">
      <Toggle.Button /> <Toggle.Text>Toggle Text</Toggle.Text> </Toggle>)
    expect(screen.getByLabelText('This is toggle button')).toBeInTheDocument()
  })

  it('style: keeps checked state attributes available for switch and styling selectors', () => {
    render(<Toggle selected>
      <Toggle.Button />
    </Toggle>)

    const toggle = screen.getByRole('switch')
    const dot = toggle.querySelector('span')

    expect(toggle).toHaveAttribute('aria-checked', 'true')
    expect(toggle).toHaveAttribute('data-checked', 'true')
    expect(dot).toHaveAttribute('data-checked', 'true')
    expect(dot).not.toHaveAttribute('aria-checked')
  })
  
  it('Render component with disabled prop', () => {
    const callback = jest.fn()
    render(<Toggle
      onSelected={callback}
      disabled
      ariaLabel='Toggle'
    >  <Toggle.Button disabled={true} /> </Toggle>)

    const toggle = screen.getByRole('switch')
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    fireEvent.click(toggle)
    expect(callback).not.toHaveBeenCalled()

  })

  it('functional: supports square variant, prop updates, and imperative ref controls', () => {
    const onSelected = jest.fn()
    const onChange = jest.fn()
    const ref = React.createRef()
    const { rerender } = render(
      <Toggle
        ref={ref}
        ariaLabel="Square toggle"
        leftText="Left option"
        rightText="Right option"
        onChange={onChange}
        onSelected={onSelected}
        selected={false}
        variant="square"
        withIcon={false}
      >
        <Toggle.Button />
        <Toggle.Text>Hidden for square</Toggle.Text>
      </Toggle>
    )

    expect(screen.queryByText('Hidden for square')).not.toBeInTheDocument()
    expect(screen.getByText('Left option')).toBeInTheDocument()
    expect(ref.current.getChecked()).toBe(false)

    act(() => {
      ref.current.setChecked(true, true, { type: 'manual' })
    })
    expect(onSelected).toHaveBeenCalledWith(true)
    expect(onChange).toHaveBeenCalledWith({ type: 'manual' }, true)
    expect(ref.current.getChecked()).toBe(true)

    act(() => {
      ref.current.toggle({ preventDefault: jest.fn(), stopPropagation: jest.fn() })
    })
    expect(ref.current.getChecked()).toBe(false)

    rerender(
      <Toggle
        ref={ref}
        ariaLabel="Square toggle"
        leftText="Left option"
        rightText="Right option"
        selected
        variant="square"
      >
        <Toggle.Button />
      </Toggle>
    )
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
  })
})
