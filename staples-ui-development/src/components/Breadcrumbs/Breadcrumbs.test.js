import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import renderer from 'react-test-renderer'
import { Breadcrumbs } from './Breadcrumbs'

describe('Breadcrumbs', () => {

  let ele = null

  beforeAll(() => {
    render(
      <Breadcrumbs
        id={defaultProps.testId}
        routes={links}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
      />
    )
    ele = screen.getByTestId(defaultProps.testId)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Breadcrumbs routes={links} />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Breadcrumbs', async () => {
    const { container } = render(
      <Breadcrumbs
        id={defaultProps.testId}
        routes={links}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
      />
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: Breadcrumb back and more items use list semantics', async () => {
    const { container } = render(
      <Breadcrumbs
        routes={links}
        backBtnText="Back"
        moreText="More"
      />
    )

    const list = container.querySelector('ul')
    expect(Array.from(list.children).every((child) => child.tagName === 'LI')).toBe(true)
    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('should render with prop', () => {
    expect(ele).toHaveAttribute('id')
  })

  it('is styled by customCSS if prop extant', () => {
    expect(ele).toHaveStyle(defaultProps.customCSS)
  })

  it('last element is not clicakble', () => {
    render(
      <Breadcrumbs
        routes={links}
        isLastEleClickable={defaultProps.isLastEleClickable}
      />
    )
    const list = screen.getAllByRole('link')
    expect(list).toHaveLength(links.length - 1)
  })

  it('last element is clicakble', async () => {
    const callback = jest.fn((e) => e.preventDefault())
    render(
      <Breadcrumbs
        routes={links}
        onClick={callback}
        isLastEleClickable
      />
    )
    const breadcrumb = screen.getAllByRole('link')
    await userEvent.click(breadcrumb[links.length - 1])
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('onClick event occurs', async () => {
    const callback = jest.fn((e) => e.preventDefault())
    render(
      <Breadcrumbs
        routes={links}
        onClick={callback}
        data-testid={defaultProps.testId}
      />
    )
    const breadcrumb = screen.getAllByRole('link')
    await userEvent.click(breadcrumb[0])
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('check back button exists and clicks', async () => {
    const callback = jest.fn((e) => e.preventDefault())
    render(
      <Breadcrumbs
        routes={links}
        onClick={callback}
        backBtnText={defaultProps.backBtnText}
        data-testid={defaultProps.testId}
      />
    )
    expect(screen.getByText('Back')).toBeInTheDocument()
    await userEvent.click(screen.getByText('Back'))
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('render breadcrumbs component with moreText', async () => {
    const callback = jest.fn((e) => e.preventDefault())
    render(
      <Breadcrumbs
        routes={links}
        onClick={callback}
        moreText={defaultProps.moreText}
        data-testid={defaultProps.testId}
      />
    )
    expect(screen.getByText(defaultProps.moreText)).toBeInTheDocument()
    await userEvent.click(screen.getByText(defaultProps.moreText))
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

})

const links = [
  {
    title: 'Home',
    link: 'https://www.staples.com',
    item: '',
    model: '',
  },
  {
    title: 'Paper & Stationery',
    link: 'https://www.staples.com/Paper-Stationery/cat_SC1676',
    item: '',
    model: '',
  },
  {
    title: 'Filler Paper',
    link: 'https://www.staples.com/Filler-Paper/cat_CL161811',
    item: '',
    model: '',
  },
  {
    title: 'Card Stock',
    link: 'https://www.staples.com/Filler-Paper/cat_CL161811',
    item: '',
    model: '',
  },
  {
    title: 'Neenah Bright White Cardstock',
    link: 'https://www.staples.com',
    item: '123456',
    model: '891011BC',
  },
]

// Constants
const defaultProps = {
  testId: 'Breadcrumb',
  backBtnText: 'Back',
  isLastEleClickable: false,
  customCSS: 'width: 20px;',
  moreText:'More Neenah Bright White',
}
