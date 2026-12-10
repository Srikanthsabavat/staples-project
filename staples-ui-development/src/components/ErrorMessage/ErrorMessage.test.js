import { render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('axe-core: ErrorMessage', async () => {
    const { container } = render(
      <ErrorMessage ariaHidden={false}>{defaultProps.children}</ErrorMessage>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('regression test matches snapshot', () => {
    const component = renderer.create(<ErrorMessage>{defaultProps.children}</ErrorMessage>)
    expect(component.toJSON()).toMatchSnapshot()
  })
})

// Constants
const defaultProps = {
  children: 'Error message',
}
