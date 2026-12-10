import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Card } from '../Card/Card'
import { UtilityGrid } from '../Grid/UtilityGrid'

describe('Utility Grid', () => {
  afterEach(() => {
    cleanup()
  })
  it('axe-core: UtilityGrid', async () => {
    const { container } = render(
      <UtilityGrid>
        <Card margin={0}>1</Card>
        <Card margin={0}>2</Card>
        <Card margin={0}>3</Card>
      </UtilityGrid>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
    expect(container.querySelector('[tabindex="0"]')).toHaveAttribute('role', 'button')
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <UtilityGrid>
        <Card margin={0}>1</Card>
        <Card margin={0}>2</Card>
        <Card margin={0}>3</Card>
        <Card margin={0}>4</Card>
        <Card margin={0}>5</Card>
      </UtilityGrid>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })
})
