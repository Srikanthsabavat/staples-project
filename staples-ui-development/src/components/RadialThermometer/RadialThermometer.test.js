import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { RadialThermometer } from './RadialThermometer'

describe('RadialThermometer', () => {

  afterEach(() => {
    cleanup()
  })

  it('axe-core: RadialThermometer', async () => {
    const { container } = render(
      <RadialThermometer
        amount={15}
        data-testid={defaultProps.testId}
        label={defaultProps.label}
        variant={defaultProps.variant}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <RadialThermometer />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without required prop', () => {
    render(
      <RadialThermometer data-testid={defaultProps.testId} />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render with label', () => {
    render(
      <RadialThermometer
        data-testid={defaultProps.testId}
        label={defaultProps.label}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render dollar variant with subtext', () => {
    render(
      <RadialThermometer
        data-testid={defaultProps.testId}
        subtext={defaultProps.subText}
        variant={defaultProps.variant}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render as complete Thermometer', () => {
    render(
      <RadialThermometer
        data-testid={defaultProps.testId}
        size={defaultProps.size}
        amount={100}
        total={100}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render Thermometer with amount less than 100', () => {
    render(
      <RadialThermometer
        data-testid={defaultProps.testId}
        amount={15}
        variant={defaultProps.variant}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render small Thermometer', () => {
    render(
      <RadialThermometer
        data-testid={defaultProps.testId}
        size='sm'
        variant={defaultProps.variant}
        subtext={defaultProps.subText}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render extra small Thermometer', () => {
    render(
      <RadialThermometer
        data-testid={defaultProps.testId}
        size='xs'
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('supports brand as a color value', () => {
    render(
      <RadialThermometer
        data-testid={defaultProps.testId}
        color="brand"
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId).querySelector('#arc1')).toHaveAttribute('stroke', '#E42A11')
  })
})

// Constants
const defaultProps = {
  testId: 'radialThermometer',
  label: 'Radial Thermometer Label',
  subText: 'to go',
  variant: 'dollar',
  size: 'lg',
}
