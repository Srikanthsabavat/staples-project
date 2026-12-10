import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Rating } from './Rating'

describe('Rating', () => {
  afterEach(() => {
    cleanup()
  })

  it('axe-core: Rating', async () => {
    const { container } = render(
      <Rating
        noOfReviews={5}
        rating={defaultProps.rating}
        reviewCallback={jest.fn()}
        reviewAriaLabel="Read 5 reviews"
        reviewsURL="https://www.staples.com"
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<Rating {...defaultProps} />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without required prop', () => {
    render(
      <Rating
        data-testid={defaultProps.testId}
        rating={defaultProps.rating}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render with tooltip', () => {
    render(
      <Rating
        rating={defaultProps.rating}
        data-testid={defaultProps.testId}
        ratingTooltipContent={<a href="google">4.5</a>}
      />,
      global.container
    )
    const ratingChildren = screen.getByTestId(defaultProps.testId).firstChild
      .childNodes
    expect(ratingChildren.length).toEqual(1)
  })

  it('should render with no of reviews props', () => {
    render(
      <Rating
        noOfReviews={5}
        rating={defaultProps.rating}
        data-testid={defaultProps.testId}
      />,
      global.container
    )
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('should render with toggleHandler props', () => {
    const reviewCallback = jest.fn()
    render(
      <Rating
        noOfReviews={5}
        reviewCallback={reviewCallback}
        rating={defaultProps.rating}
        data-testid={defaultProps.testId}
      />,
      global.container
    )

    const button = screen.getByRole('link')
    fireEvent.click(button, { key: 'Enter', keyCode: 13 })
    expect(reviewCallback).toHaveBeenCalled()
    expect(reviewCallback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: should render with keypress of rating tooltip', () => {
    render(
      <Rating
        // noOfReviews={5}
        rating={defaultProps.rating}
        data-testid={defaultProps.testId}
        ratingTooltipContent={<a href="gogle">4.5</a>}
        showLabel
        showPopover
      />,
      global.container
    )

    const button = screen.getByRole('button')
    fireEvent.keyDown(button, { key: 'Enter', keyCode: 13 })
  })
  it('functional: expands tooltip with keyboard and triggers review link callback', () => {
    const reviewCallback = jest.fn()
    render(
      <Rating
        id="rating-keyboard"
        rating={2.5}
        ratingTooltipContent={<button>Tooltip action</button>}
        reviewCallback={reviewCallback}
        noOfReviews={3}
        reviewsText="reviews"
        reviewsURL="/reviews"
        showCaret={false}
      />
    )

    const trigger = screen.getByRole('button', { name: /Rating 2.5 stars/i })
    fireEvent.keyDown(trigger, { key: ' ', keyCode: 32 })
    expect(trigger).toHaveAttribute('aria-label', expect.stringContaining('expanded'))

    const reviewLink = screen.getByRole('link', { name: /3 Reviews/i })
    fireEvent.keyDown(reviewLink, { key: 'Enter', keyCode: 13 })
    expect(reviewCallback).toHaveBeenCalled()
  })
  it('functional: expands tooltip with keyboard and triggers review link callback', () => {
    const reviewCallback = jest.fn()
    render(
      <Rating
        id="rating-keyboard"
        rating={2.5}
        ratingTooltipContent={<button>Tooltip action</button>}
        reviewCallback={reviewCallback}
        noOfReviews={3}
        reviewsText="reviews"
        reviewsURL="/reviews"
        showCaret={false}
      />
    )

    const trigger = screen.getByRole('button', { name: /Rating 2.5 stars/i })
    fireEvent.keyDown(trigger, { key: ' ', keyCode: 32 })
    expect(trigger).toHaveAttribute('aria-label', expect.stringContaining('expanded'))

    const reviewLink = screen.getByRole('link', { name: /3 Reviews/i })
    fireEvent.keyDown(reviewLink, { key: 'Enter', keyCode: 13 })
    expect(reviewCallback).toHaveBeenCalled()
  })
})

// Constants
const defaultProps = {
  rating: 3.5,
  size: 'lg',
  testId: 'rating',
}
