import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import AccountIcon from '../../icons/account'
import BoxIcon from '../../icons/box'
import { DoubleIcon } from './DoubleIcon'

describe('DoubleIcon', () => {
  it('axe-core: DoubleIcon', async () => {
    const { container } = render(
      <DoubleIcon>
        <AccountIcon
          color="color_black"
          size={50}
        />
        <BoxIcon
          color="color_black"
          size={50}
        />
      </DoubleIcon>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  // snapshot test
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <DoubleIcon>
        <AccountIcon
          color="color_black"
          size={50}
        />
        <BoxIcon
          color="color_black"
          size={50}
        />
      </DoubleIcon>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('renders the matching direct double-icon module', () => {
    const DeliveryTruckIcon = require('../../icons/delivery-truck').default
    const { container } = render(<DeliveryTruckIcon
      size={50}
      title="Delivery truck"
    />)
    expect(container.querySelectorAll('svg')).toHaveLength(2)
    expect(screen.getByLabelText('Delivery truck')).toBeInTheDocument()
  })

  let ele = null
  let svgs = null

  beforeAll(() => {
    render(
      <DoubleIcon
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
      >
        <AccountIcon
          data-testid="icon1"
          color="color_black"
          size={50}
        />
        <BoxIcon
          data-testid="icon2"
          color="red"
          size={50}
        />
      </DoubleIcon>
    )
    ele = screen.getByTestId(defaultProps.testId)
    svgs = screen.getAllByText(
      (content, element) => element.tagName.toLowerCase() === 'svg'
    )
  })

  afterAll(() => {
    cleanup()
  })

  /* PROP: children */
  it('renders the children prop given', () => {
    const iconRender = render(defaultProps.children[0])
    const icon = iconRender.getByTestId('icon1')
    expect(ele).toContainHTML(icon.innerHTML)
  })
  /* PROP: id */
  it('has id, if id prop extant', () => {
    expect(ele).toHaveAttribute('id')
  })
  /* PROP: customCSS */
  it('is styled by customCSS if prop extant', () => {
    expect(ele).toHaveStyle(defaultProps.customCSS)
  })
  /* MARKUP: SVGs */
  it('The contents of the container include two svgs', () => {
    expect(svgs.length).toBe(2)
  })
})

// Constants
const defaultProps = {
  testId: 'DoubleIcon-test-0',
  customCSS: 'width: 20px;',
  children: [
    <AccountIcon
      data-testid="icon1"
      color="color_black"
      size={50}
    />,
    <BoxIcon
      data-testid="icon2"
      color="color_black"
      size={50}
    />,
  ],
}
