import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Template } from './Template'

describe('Template', () => {

  it('axe-core: Template', async () => {
    const { container } = render(
      <Template>{defaultProps.children}</Template>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  // snapshot test
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Template>{defaultProps.children}</Template>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  // create a global variable to hold the rendered component
  let ele = null

  // create the rendered component with all testable props
  beforeAll(() => {
    render(<Template
      id={defaultProps.testId}
      data-testid={defaultProps.testId}
      customCSS={defaultProps.customCSS}
    >{defaultProps.children}</Template>)
    ele = screen.getByTestId(defaultProps.testId)
  })

  // make sure cleanup after tests
  afterAll(() => {
    cleanup()
  })

  // test each functionality and each prop, and descibe what is being tested after 'it'

  /* PROP: children */
  it('renders the children prop given', () => {
    expect(ele.innerHTML).toBe(defaultProps.children)
  })
  /* PROP: id */
  it('has id, if id prop extant', () => {
    expect(ele).toHaveAttribute('id')
  })
  /* PROP: customCSS */
  it('is styled by customCSS if prop extant', () => {
    expect(ele).toHaveStyle(defaultProps.customCSS)
  })
  /* FUNCTION: onClick */
  // need to create a new render before using fireEvent
  it('onClick changes background color from original color', () => {
    const newId = `${defaultProps.testId}-1`
    const startStyle = 'background-color: #C0DFC0;'
    const clickedStyle = 'background-color: #000000;'
    render(<Template
      id={newId}
      data-testid={newId}
      customCSS={defaultProps.customCSS}
    >{defaultProps.children}</Template>)
    ele = screen.getByTestId(newId)
    expect(ele).toHaveStyle(startStyle)
    fireEvent.click(ele)
    expect(ele).toHaveStyle(clickedStyle)
  })
})

// keep all testable/comparable values in this global object
// Constants 
const defaultProps = {
  children: 'template text content',
  testId: 'template-test-0',
  customCSS: 'width: 220px;',
}
