import { render, screen } from '@testing-library/react'
import React from 'react'
import Footer from './Footer'

describe('Footer', () => {
  it('renders children', () => {
    render(<Footer><button>Footer Button</button></Footer>)
    expect(screen.getByText('Footer Button')).toBeInTheDocument()
  })

  it('axe-core: BottomSheet Footer', async () => {
    const { container } = render(<Footer><button>Footer Button</button></Footer>)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('applies customCSS', () => {
    render(<Footer customCSS="background: #c00;">CSS Footer</Footer>)
    expect(screen.getByTestId('footer-root')).toHaveStyle('background: rgb(204, 0, 0);')
  })
})
