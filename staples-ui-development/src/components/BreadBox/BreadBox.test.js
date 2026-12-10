import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { BreadBox } from './BreadBox'

const obj = [
  {
    type: 'brand',
    breadItems: [
      {
        value: 'HP',
        ariaLabel: 'HP',
        id: 1,
      },
      {
        value: 'TRU Red (59)',
        ariaLabel: 'TRU Red (59)',
        id: 2,
      },
      {
        value: 'Brother',
        ariaLabel: 'Brother',
        id: 3,
      },
      {
        value: 'Dell',
        ariaLabel: 'Dell',
        id: 4,
      },
      {
        value: 'Lenova',
        ariaLabel: 'Lenova',
        id: 5,
      },
      {
        value: 'Sony',
        ariaLabel: 'Sony',
        id: 6,
      },
      {
        value: 'iBall',
        ariaLabel: 'iBall',
        id: 7,
      },
    ],
  },
  {
    type: 'environment',
    breadItems: [
      {
        value: 'Any Eco Feature',
        ariaLabel: 'Any Eco Feature',
        id: 8,
      },
      {
        value: 'TRU Orange (59)',
        ariaLabel: 'TRU Orange (59)',
        id: 9,
      },
    ],
  },
  {
    type: 'rating',
    breadItems: [
      {
        value: 'Rating 10',
        ariaLabel: 'Rating 10',
        id: 12,
      },
      {
        value: 'Rating 40',
        ariaLabel: 'Rating 40',
        id: 13,
      },
    ],
  },
]
describe('BreadBox', () => {
  afterEach(() => {
    cleanup
  })

  it('axe-core: BreadBox', async () => {
    const { container } = render(
      <BreadBox
        ariaLabel="Applied filters"
        data={defaultProps.data}
        handleOptionClick={jest.fn()}
        clearAllHandler={jest.fn()}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<BreadBox data={defaultProps.data} />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without required prop', () => {
    render(
      <BreadBox
        data-testid={defaultProps.testId}
        data={defaultProps.data}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should call handleOptionClick on click of any element', () => {
    const callback = jest.fn()
    render(
      <BreadBox
        data-testid={defaultProps.testId}
        data={defaultProps.data}
        handleOptionClick={callback}
      />,
      global.container
    )
    const handleClick = screen.getByLabelText(/item 1 out of 7/i)
    fireEvent.click(handleClick)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('should call clearAllHandler on click of `Clear All`', () => {
    const callback = jest.fn()
    render(
      <BreadBox
        data-testid={defaultProps.testId}
        data={defaultProps.data}
        clearAllHandler={callback}
      />,
      global.container
    )
    const lastElement = screen.getByTestId(defaultProps.testId).lastChild
    fireEvent.click(lastElement)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('should call showMoreHandler on click of `show more`', () => {
    render(
      <BreadBox
        data-testid={defaultProps.testId}
        data={obj}
      />,
      global.container
    )

    const showMoreEle = screen.getByLabelText('show more')
    fireEvent.click(showMoreEle)
    expect(screen.getByLabelText('show less')).toBeInTheDocument()

    const showLessEle = screen.getByLabelText('show less')
    fireEvent.click(showLessEle)
    expect(screen.getByLabelText('show more')).toBeInTheDocument()
  })
})

// Constants
const defaultProps = {
  data: obj,
  testId: 'breadbox',
}
