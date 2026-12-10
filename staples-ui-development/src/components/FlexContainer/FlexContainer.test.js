import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { FlexContainer } from './FlexContainer'

describe('FlexContainer', () => {

  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <FlexContainer />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without required prop', () => {
    render(
      <FlexContainer data-testid={defaultProps.testId} />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('axe-core: FlexContainer', async () => {
    const { container } = render(
      <FlexContainer data-testid={defaultProps.testId}>
        <button type="button">First action</button>
        <button type="button">Second action</button>
      </FlexContainer>
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })
})

// Constants 
const defaultProps = {
  testId: 'flex-container',
}
