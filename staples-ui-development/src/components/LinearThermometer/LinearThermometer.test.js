import { render, screen } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { LinearThermometer } from './LinearThermometer'

/** constants */
const label = 'Linear Thermometer'
const beginText = '0'
const endText = '99'
const capText = '$100'
const startCapText = '$0'

const LinearThermometerBaseComponent = () => {
  return (
    <LinearThermometer
      amount={100}
      total={100}
      color="staples_blue"
      id={defaultProps.testId}
      data-testid={defaultProps.testId}
    >
      <LinearThermometer.MainLabel />
    </LinearThermometer>
  )
}

const LinearThermometerComponent = () => {
  return (
    <LinearThermometer
      amount={24}
      total={100}
      ariaLabel="linear thermometer"
      id={defaultProps.testId}
      data-testid={defaultProps.testId}
    >
      <LinearThermometer.StartLabel>{label}</LinearThermometer.StartLabel>
      <LinearThermometer.MainLabel startLinearCapLabel={startCapText}>
        <LinearThermometer.LinearCapLabel>
          {capText}
        </LinearThermometer.LinearCapLabel>
      </LinearThermometer.MainLabel>
      <LinearThermometer.EndLabel>
        <div>{beginText}</div>
        <div>{endText}</div>
      </LinearThermometer.EndLabel>
    </LinearThermometer>
  )
}
describe('Linear Thermometer', () => {
  it('axe-core: LinearThermometer', async () => {
    const { container } = render(<LinearThermometerComponent />)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<LinearThermometerComponent />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('Render default component', () => {
    render(<LinearThermometerBaseComponent />)
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
    expect(screen.getByTestId('linear-progress-bar')).toHaveAttribute(
      'color',
      '#10A0D1'
    )
  })

  it('does not fail when no measurement content is rendered', () => {
    expect(() => render(<LinearThermometer />)).not.toThrow()
  })

  it('supports brand as a color value', () => {
    render(
      <LinearThermometer
        amount={24}
        total={100}
        color="brand"
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
      >
        <LinearThermometer.MainLabel />
      </LinearThermometer>
    )

    expect(screen.getByTestId('linear-progress-bar')).toHaveAttribute(
      'color',
      '#E42A11'
    )
  })

  it('Render component with Sub components', () => {
    render(<LinearThermometerComponent />)
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
    expect(screen.getByTestId('linear-line')).toBeTruthy()
    expect(screen.getByTestId('linear-progress-bar')).toBeTruthy()
    screen.getAllByText(
      (content, element) => element.tagName.toLowerCase() === 'div'
    )
  })
  it('Render Label, Min and Max value, Start and End value for Linear Thermometer ', () => {
    render(<LinearThermometerComponent />)
    expect(screen.getByText('Linear Thermometer')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('99')).toBeInTheDocument()
    expect(screen.getByText('$0')).toBeInTheDocument()
    expect(screen.getByText('$100')).toBeInTheDocument()
  })
  it('Render attribute and attribute`s values for Linear Thermometer ', () => {
    render(<LinearThermometerComponent />)
    expect(screen.getByTestId('linear-progress-bar')).toHaveStyle('width: 0px;')
    expect(screen.getByTestId('linear-progress-bar')).toHaveAttribute(
      'color',
      '#E42A11'
    )

    expect(screen.getByTestId('linear-progress-bar')).not.toHaveAttribute(
      'color',
      '#F3F3F3'
    )
  })
})

// Constants
const defaultProps = {
  testId: 'linear-0',
}
