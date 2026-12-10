import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Selector } from './Selector'

const DirectIcon = () => <svg data-testid="direct-selector-icon" />

describe('Selector', () => {

  // snapshot test
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Selector
        variant={defaultProps.variant}
        options={defaultProps.colorOptions}
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Selector', async () => {
    const { container } = render(
      <Selector
        ariaLabel="Color selector"
        variant={defaultProps.variant}
        options={defaultProps.colorOptions}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('functional: renders a direct icon component instead of the legacy option value', () => {
    render(<Selector
      variant="icon"
      options={[{
        icon: DirectIcon,
        label: 'Direct icon',
        value: 'no-image',
      }]}
    />)

    expect(screen.getByTestId('direct-selector-icon')).toBeInTheDocument()
  })

  it('renders a legacy icon-name option when no direct icon component is supplied', () => {
    const { container } = render(<Selector
      variant="icon"
      options={[{ label: 'Legacy icon', value: 'shirt' }]}
    />)

    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  let ele = null
  beforeAll(() => {
    render(<Selector
      variant={defaultProps.variant}
      options={defaultProps.colorOptions}
      id={defaultProps.testId}
      data-testid={defaultProps.testId}
      customCSS={defaultProps.customCSS}
    />)
    ele = screen.getByTestId(defaultProps.testId)
  })

  afterAll(() => {
    cleanup()
  })

  /* PROP: id */
  it('has id, if id prop extant', () => {
    expect(ele).toHaveAttribute('id')
  })
  /* FUNCTION: onClick */
  it('onClick changes selected index and fires callback', () => {
    const callback = jest.fn()
    render(
      <Selector
        onChange={callback}
        variant={defaultProps.variant}
        options={defaultProps.colorOptions}
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
      />
    )
    const firstOption = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.click(firstOption)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })
})

// Constants
const defaultProps = {
  variant: 'color',
  colorOptions: [
    { value: '#DE7BC2', label: 'red color' },
    { value: '#ff9450', label: 'orange color' },
    { value: '#f5be2f', label: 'yellow color' },
    { value: '#8cbf3c', label: 'green color' },
    { value: '#9ab2e1', label: 'blue color' },
    { value: '#757cd2', label: 'purple color' },
  ],
  iconOptions: [
    { value: 'shirt', label: 'Shirt' },
    { value: 'snowflake', label: 'Snowflake' },
    { value: 'relax', label: 'Relax' },
    { value: 'search', label: 'Search' },
    { value: 'save', label: 'Save' },
    { value: 'print', label: 'Print' },
  ],
  testId: 'selector-test-0',
  customCSS: 'backgroud-color: pink;',
}
