import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Droplet } from './Droplet'

describe('Droplet', () => {
    afterEach(() => {
        cleanup
    })

    it('renders with tricolor, matching snapshot', () => {
        const component = renderer.create(
          <Droplet
            size={35}
            ariaLabel="Testing with aria label"
            number={3}
            color="tricolor"
          />
        )
        expect(component.toJSON()).toMatchSnapshot()
    })

    it('axe-core: Droplet without an accessible name', async () => {
        const { container } = render(
          <Droplet
            size={35}
            number={3}
            color="tricolor"
          />
        )

        const results = await axeCore(container)

        expect(results.violations).toHaveLength(0)
    })

    it('ada-functional: exposes badge text unless an accessible name is provided', () => {
        const { container, rerender } = render(<Droplet number={3} />)

        expect(container.querySelector('[role="img"]')).toBeNull()
        expect(container).toHaveTextContent('3')

        rerender(<Droplet
          number={3}
          ariaLabel="  "
        />)

        expect(container.querySelector('[role="img"]')).toBeNull()
        expect(container).toHaveTextContent('3')

        rerender(<Droplet
          number={3}
          ariaLabel="Ink droplet"
        />)

        expect(container.querySelector('[role="img"]')).toHaveAttribute('aria-label', 'Ink droplet')
    })
})
