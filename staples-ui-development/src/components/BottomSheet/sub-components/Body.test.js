import { render, fireEvent, screen } from '@testing-library/react'
import React from 'react'
import Body from './Body'

describe('Body', () => {
  it('renders children', () => {
    render(<Body><div>Body Content</div></Body>)
    expect(screen.getByText('Body Content')).toBeInTheDocument()
  })

  it('axe-core: BottomSheet Body', async () => {
    const { container } = render(<Body><div>Body Content</div></Body>)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('applies customCSS', () => {
    render(<Body customCSS="background: #c00;">CSS Body</Body>)
    expect(screen.getByTestId('body-root')).toHaveStyle('background: rgb(204, 0, 0);')
  })

  it('calls scrollEndCallback when scrolled to end', () => {
    const callback = jest.fn()
    render(
      <Body scrollEndCallback={callback}>
        <div style={{ height: 2000 }}>Long Content</div>
      </Body>
    )
    const body = screen.getByText('Long Content').parentElement
    Object.defineProperty(body, 'scrollHeight', { value: 2000, configurable: true })
    Object.defineProperty(body, 'offsetHeight', { value: 500, configurable: true })
    Object.defineProperty(body, 'scrollTop', { value: 1500, configurable: true })
    fireEvent.scroll(body)
    expect(callback).toHaveBeenCalled()
  })
})
