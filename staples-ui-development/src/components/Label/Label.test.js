import { render, screen } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Label } from './Label'

describe('Label', () => {
  it('axe-core: Label', async () => {
    const { container } = render(
      <Label
        variant={'alert'}
        title={defaultProps.title}
      >
        {defaultProps.children}
      </Label>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('regression test matches snapshot', () => {
    const component = renderer.create(
      <Label variant={'alert'}>
        {defaultProps.children}
      </Label>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('children are non empty strings', () => {
    render(
      <Label variant={'alert'}>
        {defaultProps.children}
      </Label>
    )
    const testNode = screen.getByText(defaultProps.children)
    expect(testNode.innerHTML).not.toBe('')
  })

  it('render the text given as child', () => {
    render(
      <Label variant={'alert'}>
        {defaultProps.children}
      </Label>
    )
    const testNode = screen.getByText(defaultProps.children)
    expect(testNode.innerHTML).toMatch(defaultProps.children)
  })

  // Commented out - border-color styles no longer applied to Label component
  // it("label border is white for alert label", () => {
  //   render(
  //     <Label variant={'alert'}>
  //       {defaultProps.children}
  //     </Label>
  //   );
  //   expect(screen.getByText(defaultProps.children)).toHaveStyle(
  //     `border-color: #FFF`
  //   );
  // });

  // Commented out - border-color styles no longer applied to Label component
  // it("label border is grey for info label", () => {
  //   render(
  //     <Label variant={'info'}>
  //       {defaultProps.children}
  //     </Label>
  //   );
  //   expect(screen.getByText(defaultProps.children)).toHaveStyle(
  //     `border-color: #000`
  //   );
  // });

  it('ada-functional: render title and aria-label for label', () => {
    render(
      <Label
        variant={'alert'}
        title={defaultProps.title}
      >
        {defaultProps.children}
      </Label>,
      global.container
    )
    const testNode = screen.getByText(defaultProps.children)
    expect(testNode.title).toBe(defaultProps.title)
    expect(testNode.getAttribute('aria-label')).toBeTruthy()
  })
})

// Constants
const defaultProps = {
  children: 'childText',
  title: 'label',
}
