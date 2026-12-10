import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Row, Container, Column } from './Grid'

describe('Grid', () => {
  afterEach(() => {
    cleanup()
  })
  it('axe-core: Grid', async () => {
    const { container } = render(
      <Container>
        <Row columns={12}>
          <Column span={4}>Column 1</Column>
          <Column span={4}>Column 2</Column>
          <Column span={4}>Column 3</Column>
        </Row>
      </Container>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('axe-core: Container', async () => {
    const { container } = render(
      <Container>
        <div>Container content</div>
      </Container>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('axe-core: Row', async () => {
    const { container } = render(
      <Row columns={12}>
        <div>Row content</div>
      </Row>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('axe-core: Column', async () => {
    const { container } = render(
      <Column span={12}>
        Column content
      </Column>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const isColumn = false
    const isColumnTrue = true
    const component = renderer.create(
        <Container>
        <Row columns={12}>
       <Column span={3}>
           Column 1
          </Column>
         {isColumn && <Column span={3}>
           Column 2
          </Column> }
         <Column span={3}>
           Column 3
          </Column>
          {isColumnTrue && <Column span={3}>
           Column 4
          </Column>}
        </Row>
      </Container>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })
})
