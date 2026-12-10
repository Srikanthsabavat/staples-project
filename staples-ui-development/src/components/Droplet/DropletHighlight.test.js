import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { DropletHighlight } from './DropletHighlight'

describe('Droplet', () => {
    afterEach(() => {
        cleanup
    })

    it('axe-core: DropletHighlight', async () => {
        const { container } = render(
            <DropletHighlight
              ariaLabel="Photo value pack ink"
              color="photo value pack"
              num={1}
              yieldType="Standard"
              size="md"
              direction="vertical"
              pages="1,000"
            />
        )

        const results = await axeCore(container)
        expect(results.violations).toHaveLength(0)
    })

    it('renders DropletHighlight, matching snapshot', () => {
        const component = renderer.create(
            <DropletHighlight
              color="photo value pack"
              num={1}
              yieldType="Standard"
              size="md"
              direction="vertical"
              pages="1,000"
            />
        )
        expect(component.toJSON()).toMatchSnapshot()
    })
})
