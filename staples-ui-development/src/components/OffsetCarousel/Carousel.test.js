import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import { Carousel } from './Carousel'

describe('Carousel', () => {
  // snapshot test
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Carousel>{defaultProps.children}</Carousel>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Carousel', async () => {
    render(
      <Carousel
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
      >
        {defaultProps.children}
      </Carousel>
    )

    const results = await axeCore(
      document.querySelector(
        '[role="region"][aria-roledescription="carousel"]'
      )
    )

    expect(results.violations).toHaveLength(0)
  })

  // create a global variable to hold the rendered component
  let ele = null

  // create the rendered component with all testable props
  beforeAll(() => {
    render(
      <Carousel
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
      >
        {defaultProps.children}
      </Carousel>
    )
    ele = screen.getByTestId(defaultProps.testId)
  })

  // make sure cleanup after tests
  afterAll(() => {
    cleanup()
  })

  // test each functionality and each prop, and descibe what is being tested after 'it'

  /* PROP: children */
  it('renders the children prop given', () => {
    render(
      <Carousel
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
      >
        {defaultProps.children}
      </Carousel>
    )
    expect(screen.getByTestId(defaultProps.testId)).toHaveTextContent(defaultProps.children[0])
  })

  /* PROP: id */
  it('has id, if id prop extant', () => {
    expect(ele).toHaveAttribute('id')
  })

  /* PROP: customCSS */
  it('is styled by customCSS if prop extant', () => {
    expect(ele).toHaveStyle(defaultProps.customCSS)
  })

  /* FUNCTION: onClick */
  // need to create a new render before using fireEvent
  it('onClick changes background color from original color', () => {
    const newId = `${defaultProps.testId}-1`
    const startStyle = 'background-color: rgb(249 166 225);'
    const clickedStyle = 'background-color: rgb(240 113 32);'

    render(
      <Carousel
        id={newId}
        data-testid={newId}
        customCSS={defaultProps.customCSS}
      >
        {defaultProps.children}
      </Carousel>
    )

    ele = screen.getByTestId(newId)

    expect(ele).toHaveStyle(startStyle)
    fireEvent.click(ele)
    expect(ele).toHaveStyle(clickedStyle)
  })

  it('shows a load more tile instead of a right arrow when dynamicLoad is true and arrows are hidden', async () => {
    const onArrowClick = jest.fn()
    const clientWidthSpy = jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get')
    const scrollWidthSpy = jest.spyOn(HTMLElement.prototype, 'scrollWidth', 'get')
    const offsetWidthSpy = jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
    const offsetLeftSpy = jest.spyOn(HTMLElement.prototype, 'offsetLeft', 'get')

    clientWidthSpy.mockImplementation(function clientWidth() {
      if (this.id === 'carousel-dynamic-load-tile-test-viewport') return 500
      return 1012
    })
    scrollWidthSpy.mockImplementation(function scrollWidth() {
      if (this.id === 'carousel-dynamic-load-tile-test-list') return 1012
      return 500
    })
    offsetWidthSpy.mockImplementation(function offsetWidth() {
      if (this.getAttribute('aria-label') === 'Load more carousel items') return 160
      return 500
    })
    offsetLeftSpy.mockImplementation(function offsetLeft() {
      if (this.getAttribute('aria-label') === 'Load more carousel items') return 512
      return 0
    })

    try {
      const { container } = render(
        <Carousel
          id="carousel-dynamic-load-tile-test"
          dynamicLoad
          showArrows={false}
          onArrowClick={onArrowClick}
        >
          {defaultProps.children}
        </Carousel>
      )

      expect(container.querySelector('#carousel-dynamic-load-tile-test-arrow-right')).not.toBeInTheDocument()
      const srNext = container.querySelector('#carousel-dynamic-load-tile-test-sr-next')
      expect(srNext).toBeInTheDocument()
      const loadMore = container.querySelector('#carousel-dynamic-load-tile-test-load-more')
      expect(loadMore).toBeInTheDocument()
      expect(loadMore).toHaveAttribute('data-no-drag')
      expect(loadMore).toHaveAttribute('tabindex', '-1')
      expect(loadMore.parentElement).toHaveAttribute('aria-hidden', 'true')

      await act(async () => {
        srNext.focus()
      })

      expect(document.activeElement).toBe(srNext)
      await waitFor(() => {
        expect(loadMore).toHaveAttribute('data-sr-focus', 'true')
      })

      await act(async () => {
        srNext.blur()
      })

      await waitFor(() => {
        expect(loadMore).not.toHaveAttribute('data-sr-focus')
      })

      fireEvent.click(srNext)
      expect(onArrowClick).toHaveBeenCalledWith(1, expect.any(Number), true)
      onArrowClick.mockClear()

      await waitFor(() => {
        expect(loadMore.parentElement).not.toHaveAttribute('inert')
      })
      expect(loadMore).toHaveAttribute('tabindex', '-1')

      fireEvent.click(loadMore)

      expect(onArrowClick).toHaveBeenCalledWith(1, expect.any(Number), true)
    } finally {
      clientWidthSpy.mockRestore()
      scrollWidthSpy.mockRestore()
      offsetWidthSpy.mockRestore()
      offsetLeftSpy.mockRestore()
    }
  })

  it('loads more from the visible right arrow when dynamicLoad is at the loaded end', async () => {
    const onArrowClick = jest.fn()
    const clientWidthSpy = jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get')
    const scrollWidthSpy = jest.spyOn(HTMLElement.prototype, 'scrollWidth', 'get')

    clientWidthSpy.mockImplementation(() => 500)
    scrollWidthSpy.mockImplementation(() => 500)

    const renderCarousel = (children) => (
      <Carousel
        id="carousel-arrow-load-more-label-test"
        dynamicLoad
        showArrows
        onArrowClick={onArrowClick}
        numTilesByBreakpoint={{
          xs: 1,
          sm: 1,
          md: 1,
          lg: 1,
        }}
      >
        {children}
      </Carousel>
    )

    try {
      const { container, rerender } = render(renderCarousel(defaultProps.children))
      const rightArrow = container.querySelector('#carousel-arrow-load-more-label-test-arrow-right')

      expect(rightArrow).toHaveAttribute('aria-label', 'Load more content')

      fireEvent.click(rightArrow)

      expect(onArrowClick).toHaveBeenCalledWith(0, 1, true)

      rerender(renderCarousel([
        ...defaultProps.children,
        'Loaded item 2',
        'Loaded item 3',
      ]))

      await waitFor(() => {
        expect(onArrowClick).toHaveBeenCalledWith(1, 3, false)
        expect(document.activeElement).toHaveAttribute('id', 'carousel-item-1')
      })

      onArrowClick.mockClear()

      fireEvent.click(rightArrow)

      expect(onArrowClick).toHaveBeenCalledWith(1, 3, true)

      rerender(renderCarousel([
        ...defaultProps.children,
        'Loaded item 2',
        'Loaded item 3',
        'Loaded item 4',
      ]))

      await waitFor(() => {
        expect(onArrowClick).toHaveBeenCalledWith(2, 4, false)
        expect(document.activeElement).toHaveAttribute('id', 'carousel-item-2')
      })
    } finally {
      clientWidthSpy.mockRestore()
      scrollWidthSpy.mockRestore()
    }
  })

  it('ada-functional: mirrors hidden next control focus on the visible right arrow', async () => {
    const clientWidthSpy = jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get')
    const scrollWidthSpy = jest.spyOn(HTMLElement.prototype, 'scrollWidth', 'get')

    clientWidthSpy.mockImplementation(() => 500)
    scrollWidthSpy.mockImplementation(() => 1000)

    try {
      const { container } = render(
        <Carousel
          id="carousel-sr-arrow-focus-test"
          showArrows
          numTilesByBreakpoint={{
            xs: 1,
            sm: 1,
            md: 1,
            lg: 1,
          }}
        >
          {defaultProps.children}
        </Carousel>
      )

      const srNext = container.querySelector(
        '#carousel-sr-arrow-focus-test-sr-next'
      )
      const rightArrow = container.querySelector(
        '#carousel-sr-arrow-focus-test-arrow-right'
      )

      await act(async () => {
        srNext.focus()
      })

      expect(document.activeElement).toBe(srNext)
      await waitFor(() => {
        expect(rightArrow).toHaveAttribute('data-sr-focus', 'true')
      })

      await act(async () => {
        srNext.blur()
      })

      await waitFor(() => {
        expect(rightArrow).not.toHaveAttribute('data-sr-focus')
      })
    } finally {
      clientWidthSpy.mockRestore()
      scrollWidthSpy.mockRestore()
    }
  })

  it('loads more on the first click when the load more tile is visible', async () => {
    const onArrowClick = jest.fn()
    const clientWidthSpy = jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get')
    const scrollWidthSpy = jest.spyOn(HTMLElement.prototype, 'scrollWidth', 'get')
    const offsetWidthSpy = jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
    const offsetLeftSpy = jest.spyOn(HTMLElement.prototype, 'offsetLeft', 'get')

    clientWidthSpy.mockImplementation(function clientWidth() {
      if (this.id === 'carousel-visible-load-more-test-viewport') return 500
      return 1012
    })
    scrollWidthSpy.mockImplementation(function scrollWidth() {
      if (this.id === 'carousel-visible-load-more-test-list') return 1012
      return 500
    })
    offsetWidthSpy.mockImplementation(function offsetWidth() {
      if (this.getAttribute('aria-label') === 'Load more carousel items') return 160
      return 500
    })
    offsetLeftSpy.mockImplementation(function offsetLeft() {
      if (this.getAttribute('aria-label') === 'Load more carousel items') return 480
      return 0
    })

    try {
      const { container } = render(
        <Carousel
          id="carousel-visible-load-more-test"
          dynamicLoad
          showArrows={false}
          onArrowClick={onArrowClick}
        >
          {defaultProps.children}
        </Carousel>
      )

      const loadMore = container.querySelector('#carousel-visible-load-more-test-load-more')
      expect(loadMore).toHaveAttribute('data-no-drag')

      await waitFor(() => {
        expect(loadMore.parentElement).not.toHaveAttribute('inert')
      })
      expect(loadMore).toHaveAttribute('tabindex', '-1')

      fireEvent.click(loadMore)

      expect(onArrowClick).toHaveBeenCalledWith(0, expect.any(Number), true)
    } finally {
      clientWidthSpy.mockRestore()
      scrollWidthSpy.mockRestore()
      offsetWidthSpy.mockRestore()
      offsetLeftSpy.mockRestore()
    }
  })

  it('ada-functional: keeps focus on the current page until dynamic load rotates to the next page', async () => {
    const onArrowClick = jest.fn()
    const clientWidthSpy = jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get')
    const scrollWidthSpy = jest.spyOn(HTMLElement.prototype, 'scrollWidth', 'get')
    const offsetWidthSpy = jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
    const offsetLeftSpy = jest.spyOn(HTMLElement.prototype, 'offsetLeft', 'get')

    clientWidthSpy.mockImplementation(function clientWidth() {
      if (this.id === 'carousel-dynamic-load-reset-test-viewport') return 500
      return 1012
    })
    scrollWidthSpy.mockImplementation(function scrollWidth() {
      if (this.id === 'carousel-dynamic-load-reset-test-list') return 1012
      return 500
    })
    offsetWidthSpy.mockImplementation(function offsetWidth() {
      if (this.getAttribute('aria-label') === 'Load more carousel items') return 160
      return 500
    })
    offsetLeftSpy.mockImplementation(function offsetLeft() {
      if (this.getAttribute('aria-label') === 'Load more carousel items') return 480
      return 0
    })

    const renderCarousel = (children) => (
      <Carousel
        id="carousel-dynamic-load-reset-test"
        dynamicLoad
        showArrows={false}
        onArrowClick={onArrowClick}
        numTilesByBreakpoint={{
          xs: 1,
          sm: 1,
          md: 1,
          lg: 1,
        }}
      >
        {children}
      </Carousel>
    )

    try {
      const { container, rerender } = render(renderCarousel(defaultProps.children))
      const loadMore = container.querySelector('#carousel-dynamic-load-reset-test-load-more')
      const srNext = container.querySelector('#carousel-dynamic-load-reset-test-sr-next')

      await waitFor(() => {
        expect(loadMore.parentElement).not.toHaveAttribute('inert')
      })
      expect(loadMore).toHaveAttribute('tabindex', '-1')

      fireEvent.click(srNext)

      await waitFor(() => {
        expect(document.activeElement).toHaveAttribute('id', 'carousel-item-0')
      })

      rerender(renderCarousel([
        ...defaultProps.children,
        'New carousel item 2',
        'New carousel item 3',
        'New carousel item 4',
      ]))

      await waitFor(() => {
        expect(screen.getByText(/Page 2 of 5/i)).toBeInTheDocument()
        expect(document.activeElement).toHaveAttribute('id', 'carousel-item-1')
      })
    } finally {
      clientWidthSpy.mockRestore()
      scrollWidthSpy.mockRestore()
      offsetWidthSpy.mockRestore()
      offsetLeftSpy.mockRestore()
    }
  })

  it('moves to the requested next page after arrow-triggered dynamic load adds children', async () => {
    const onArrowClick = jest.fn()
    const clientWidthSpy = jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get')
    const scrollWidthSpy = jest.spyOn(HTMLElement.prototype, 'scrollWidth', 'get')

    clientWidthSpy.mockImplementation(function clientWidth() {
      if (this.id === 'carousel-arrow-dynamic-page-test-viewport') return 500
      return 1012
    })
    scrollWidthSpy.mockImplementation(function scrollWidth() {
      if (this.id === 'carousel-arrow-dynamic-page-test-list') return 1012
      return 500
    })

    const renderCarousel = (children) => (
      <Carousel
        id="carousel-arrow-dynamic-page-test"
        dynamicLoad
        showArrows
        onArrowClick={onArrowClick}
        numTilesByBreakpoint={{
          xs: 2,
          sm: 2,
          md: 2,
          lg: 2,
        }}
      >
        {children}
      </Carousel>
    )

    try {
      const { container, rerender } = render(renderCarousel([
        'Page one item 1',
        'Page one item 2',
      ]))
      const rightArrow = container.querySelector('#carousel-arrow-dynamic-page-test-arrow-right')
      expect(rightArrow).toHaveAttribute('aria-label', 'Next page of slider')

      fireEvent.click(rightArrow)

      rerender(renderCarousel([
        'Page one item 1',
        'Page one item 2',
        'Page two item 1',
        'Page two item 2',
        'Page three item 1',
      ]))

      await waitFor(() => {
        expect(onArrowClick).toHaveBeenCalledWith(1, 3, false)
        expect(document.activeElement).toHaveAttribute('id', 'carousel-item-2')
      })
    } finally {
      clientWidthSpy.mockRestore()
      scrollWidthSpy.mockRestore()
    }
  })
})

// keep all testable/comparable values in this global object
// Constants
const defaultProps = {
  children: ['Carousel text content'],
  testId: 'Carousel-test-0',
  customCSS: 'width: 220px;',
}
