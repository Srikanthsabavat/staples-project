import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Button } from '../Button/Button'
import { CarouselTitle } from './CarouselTitle'

describe('CarouselTitle', () => {
  // snapshot test
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <CarouselTitle>{defaultProps.children}</CarouselTitle>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: CarouselTitle', async () => {
    const { container } = render(
      <CarouselTitle
        text={defaultProps.text}
        align={defaultProps.align}
        direction={defaultProps.direction}
      >
        {defaultProps.children}
      </CarouselTitle>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  // Globals
  let ele = null
  let h2 = null

  beforeAll(() => {
    render(
      <CarouselTitle
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
        text={defaultProps.text}
        align={defaultProps.align}
        direction={defaultProps.direction}
      >
        {defaultProps.children}
      </CarouselTitle>
    )
    ele = screen.getByTestId(defaultProps.testId)
    h2 = screen.getByText(
      (content, element) => element.tagName.toLowerCase() === 'h2'
    )
  })

  afterAll(() => {
    cleanup()
  })

  /* PROP: children */
  it('renders the children prop given', () => {
    expect(ele).toHaveTextContent(defaultProps.text)
  })

  /* PROP: id */
  it('has id, if id prop extant', () => {
    expect(ele).toHaveAttribute('id')
  })

  /* Markup and text styling is correct */
  it('shows the title in an h2 that is motiva-medium and 26px size', () => {
    expect(h2).toHaveStyle(contentStyles.font)
    expect(h2).toHaveStyle(contentStyles.fontSize)
  })

  /* PROP: align */
  it('align prop will style the text', () => {
    expect(ele).toHaveStyle(contentStyles.align)
  })

  /* PROP: direction */
  it('direction prop will style the text elements', () => {
    expect(ele).toHaveStyle(contentStyles.direction)
  })
})

// Constants
const defaultProps = {
  children: <Button size="sm">Example Button</Button>,
  text: 'the title of the h2',
  direction: 'column',
  align: 'center',
  testId: 'CarouselTitle-test-0',
  customCSS: 'background: pink;',
}

const contentStyles = {
  font: 'font-family: "Motiva-Medium","Motiva",Helvetica,Arial,sans-serif',
  fontSize: 'font-size: 26px',
  direction: `flex-direction: ${defaultProps.direction}`,
  align: `justify-content: ${defaultProps.align}`,
}
