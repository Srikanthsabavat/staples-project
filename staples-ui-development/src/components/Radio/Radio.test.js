import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Radio } from './Radio'

const options = [
  {
    value: 'Checked',
    text: 'Checked',
    id: 'checked',
  },
  {
    value: 'Disabled',
    text: 'Disabled',
    id: 'disabled',
    disabled: true,
  },
  {
    value: 'UnChecked',
    text: 'UnChecked',
    id: 'unchecked',
  },
  {
    value: 'Error',
    text: 'Error',
    id: 'error',
    error: true,
  },
]

describe('Radio', () => {

  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Radio options={defaultProps.options} />,
      global.container
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Radio', async () => {
    const { container } = render(
      <Radio
        ariaLabel={defaultProps.ariaLabel}
        options={defaultProps.options}
        selectedValue={defaultProps.options[0].value}
      />
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })
  
  it('should render without required prop', () => {
    render(
      <Radio
        data-testid={defaultProps.testId}
        options={defaultProps.options}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render dark variant', () => {
    render(
      <Radio
        data-testid={defaultProps.testId}
        variant={defaultProps.variant}
        options={defaultProps.options}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('ada-functional: should work with up arrow key', () => {
    render(
      <Radio
        data-testid={defaultProps.testId}
        options={defaultProps.options}
      />,
      global.container
    )
    const radio = screen.getByTestId(defaultProps.testId).lastChild
    fireEvent.keyDown(radio, { keyCode: 38 })
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('ada-functional: should work with down arrow key', () => {
    render(
      <Radio
        data-testid={defaultProps.testId}
        options={defaultProps.options}
      />,
      global.container
    )
    const radio = screen.getByTestId(defaultProps.testId).lastChild
    fireEvent.keyDown(radio, { keyCode: 40 })
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should call callback on click', () => {
    const callback = jest.fn()
    render(
      <Radio
        data-testid={defaultProps.testId}
        options={defaultProps.options}
        onChange={callback}
      />,
      global.container
    )
    const radio = screen.getByTestId(defaultProps.testId).lastChild
    fireEvent.click(radio)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: should call callback on enter', () => {
    const callback = jest.fn()
    render(
      <Radio
        data-testid={defaultProps.testId}
        options={defaultProps.options}
        onChange={callback}
      />,
      global.container
    )
    const radio = screen.getByTestId(defaultProps.testId).lastChild
    fireEvent.keyDown(radio, { keyCode: 13 })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })
})

// Constants 
const defaultProps = {
  testId: 'radio',
  ariaLabel: 'Choose a purchase option',
  variant: 'dark',
  options: options,
}
