import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { TricolorDroplet } from './TricolorDroplet'

describe('Droplet', () => {
    afterEach(() => {
        cleanup
    })

    it('axe-core: TricolorDroplet', async () => {
        const { container } = render(
          <TricolorDroplet
            badge={true}
            size={50}
            ariaLabel="Testing aria label"
          />
        )

        const results = await axeCore(container)
        expect(results.violations).toHaveLength(0)
    })

    it('ada-functional: labels informative SVGs and hides decorative SVGs', () => {
        const { container, rerender } = render(<TricolorDroplet />)
        const svg = container.querySelector('svg')

        expect(svg).toHaveAttribute('aria-hidden', 'true')
        expect(svg).not.toHaveAttribute('role')

        rerender(<TricolorDroplet ariaLabel="  " />)

        expect(svg).toHaveAttribute('aria-hidden', 'true')
        expect(svg).not.toHaveAttribute('role')

        rerender(<TricolorDroplet ariaLabel="Tricolor droplet" />)

        expect(svg).toHaveAttribute('role', 'img')
        expect(svg).toHaveAttribute('aria-label', 'Tricolor droplet')
        expect(svg).not.toHaveAttribute('aria-hidden')
    })

    it('renders TricolorDroplet with default props, matching snapshot', () => {
        const component = renderer.create(
          <TricolorDroplet />
        )
        expect(component.toJSON()).toMatchSnapshot()
    })

    it('renders TricolorDroplet with badge, matching snapshot', () => {
        const component = renderer.create(
          <TricolorDroplet badge={true} />
        )
        expect(component.toJSON()).toMatchSnapshot()
    })

    it('renders TricolorDroplet with size, matching snapshot', () => {
        const component = renderer.create(
          <TricolorDroplet size={50} />
        )
        expect(component.toJSON()).toMatchSnapshot()
    })

    it('ada-functional: renders TricolorDroplet with aria label, matching snapshot', () => {
        const component = renderer.create(
          <TricolorDroplet ariaLabel="Testing aria label" />
        )
        expect(component.toJSON()).toMatchSnapshot()
    })

    it('renders TricolorDroplet with all props, matching snapshot', () => {
        const component = renderer.create(
          <TricolorDroplet
            badge={true}
            size={50}
            ariaLabel="Testing aria label"
          />
        )
        expect(component.toJSON()).toMatchSnapshot()
    })
})
