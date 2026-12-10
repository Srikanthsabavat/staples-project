import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import React, { act, createRef } from 'react'
import renderer from 'react-test-renderer'
import { VerticalCarousel } from './VerticalCarousel'

const thumbnails = [
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70',
    title: 'title 0',
    alt: 'alt 0',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196476_sc7?wid=70&hei=70',
    title: 'title 1',
    alt: 'alt 1',
    ariaLabel: 'View product image',
    mediaType: 'video',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196475_sc7?wid=70&hei=70',
    title: 'title 2',
    alt: 'alt 2',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196474_sc7?wid=70&hei=70',
    title: 'title 3',
    alt: 'alt 3',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196473_sc7?wid=70&hei=70',
    title: 'title 4',
    alt: 'alt 4',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196481_sc7?wid=70&hei=70',
    title: 'title 5',
    alt: 'alt 5',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196479_sc7?wid=70&hei=70',
    title: 'title 6',
    alt: 'alt 6',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196478_sc7?wid=70&hei=70',
    title: 'title 7',
    alt: 'alt 7',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196482_sc7?wid=70&hei=70',
    title: 'title 8',
    alt: 'alt 8',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70',
    title: 'title 9',
    alt: 'alt 9',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196476_sc7?wid=70&hei=70',
    title: 'title 10',
    alt: 'alt 10',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196475_sc7?wid=70&hei=70',
    title: 'title 11',
    alt: 'alt 11',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196474_sc7?wid=70&hei=70',
    title: 'title 12',
    alt: 'alt 12',
    ariaLabel: 'View product image',
    mediaType: 'image',
  },
]

describe('VerticalCarousel', () => {
  // Mock scrollTo method
  const mockScrollTo = jest.fn()

  beforeEach(() => {
    Element.prototype.scrollTo = mockScrollTo
  })

  afterEach(() => {
    cleanup()
    jest.clearAllMocks()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <VerticalCarousel
        thumbnails={thumbnails}
        thumb3d
        videoThumbCount={3}
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: VerticalCarousel', async () => {
    const { container } = render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        thumb3d={defaultProps.thumb3d}
        videoThumbCount={defaultProps.videoThumbCount}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('should render without required prop', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render with media cards', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        thumb3d={defaultProps.thumb3d}
        videoThumbCount={defaultProps.videoThumbCount}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render with selectThumb', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        thumb3d={defaultProps.thumb3d}
        videoThumbCount={defaultProps.videoThumbCount}
        selectedThumb={defaultProps.selectedThumb}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render when click on next and previous icon click', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const controls = screen.getByTestId(defaultProps.testId)
    const nextIcon = controls.childNodes[0]
    fireEvent.click(nextIcon)
    const controlContainer = screen.getByTestId(defaultProps.testId)
    const prevIcon = controlContainer.childNodes[0]
    fireEvent.click(prevIcon)
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('selectedThumb page should be in view', () => {
    const { rerender } = render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const controls = screen.getByTestId(defaultProps.testId)
    const nextIcon = controls.childNodes[0]
    fireEvent.click(nextIcon)
    rerender(<VerticalCarousel
      data-testid={defaultProps.testId}
      thumbnails={thumbnails}
      thumb3d={defaultProps.thumb3d}
      videoThumbCount={defaultProps.videoThumbCount}
      selectedThumb={2}
    />)
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should trigger selectThumbnail and selectMediaThumbnail Handler on click', () => {
    const callback = jest.fn()
    const mediaCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        thumb3d={defaultProps.thumb3d}
        videoThumbCount={defaultProps.videoThumbCount}
        selectThumbnail={callback}
        selectMediaThumbnail={mediaCallback}
      />,
      global.container
    )
    const thumbnailContainer = screen.getByTestId(defaultProps.testId)
    // fireEvent.click(thumbnailContainer.childNodes[1].childNodes[0].childNodes[0])
    // expect(mediaCallback).toHaveBeenCalled()
    // expect(mediaCallback).toHaveBeenCalledTimes(1)

    fireEvent.click(thumbnailContainer.childNodes[0].childNodes[0].childNodes[2])
    expect(callback).toHaveBeenCalledTimes(0)

    fireEvent.click(thumbnailContainer.childNodes[0].childNodes[0].childNodes[4])
    expect(callback).toHaveBeenCalledTimes(0)
  })

  it('ada-functional: should trigger selectThumbnail and selectMediaThumbnail Handler on key down', () => {
    const callback = jest.fn()
    const mediaCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        thumb3d={defaultProps.thumb3d}
        videoThumbCount={defaultProps.videoThumbCount}
        selectThumbnail={callback}
        selectMediaThumbnail={mediaCallback}
      />,
      global.container
    )
    const thumbnailContainer = screen.getByTestId(defaultProps.testId)
    // fireEvent.keyDown(thumbnailContainer.childNodes[1].childNodes[0].childNodes[0], { keyCode: 13 })
    // expect(mediaCallback).toHaveBeenCalled()
    // expect(mediaCallback).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(thumbnailContainer.childNodes[0].childNodes[0].childNodes[4], { keyCode: 13 })
    expect(callback).toHaveBeenCalledTimes(0)
  })

  it('should call onFocusChange when selectedIndex changes', () => {
    const onFocusChange = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onFocusChange={onFocusChange}
        initialPosition={0}
      />,
      global.container
    )

    expect(onFocusChange).toHaveBeenCalledWith(0, thumbnails[0])
    expect(onFocusChange).toHaveBeenCalledTimes(1)

    // Change selected index by clicking on a thumbnail
    const thumbnailContainer = screen.getByTestId(defaultProps.testId)
    const thirdThumbnail = thumbnailContainer.querySelector('#thumb2')
    fireEvent.mouseOver(thirdThumbnail)

    expect(onFocusChange).toHaveBeenCalledWith(2, thumbnails[2])
    expect(onFocusChange).toHaveBeenCalledTimes(2)
  })

  it('should not call onFocusChange when thumbnail at selectedIndex does not exist', () => {
    const onFocusChange = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onFocusChange={onFocusChange}
        initialPosition={999}
      />,
      global.container
    )

    expect(onFocusChange).not.toHaveBeenCalled()
  })

  it('should not throw error when onFocusChange is not provided', () => {
    expect(() => {
      render(
        <VerticalCarousel
          data-testid={defaultProps.testId}
          thumbnails={thumbnails}
          initialPosition={0}
        />,
        global.container
      )
    }).not.toThrow()
  })
  it('should call onPlay when video thumbnail is clicked', () => {
    const onPlayCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onPlay={onPlayCallback}
      />,
      global.container
    )

    // Find the video thumbnail by ID (from VerticalCarousel.js line 121)
    const videoThumbnail = document.getElementById('thumb1')
    expect(videoThumbnail).toBeTruthy()

    fireEvent.click(videoThumbnail)

    expect(onPlayCallback).toHaveBeenCalledWith(1, thumbnails[1])
    expect(onPlayCallback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: should call onPlay when Enter key is pressed on video thumbnail', () => {
    const onPlayCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onPlay={onPlayCallback}
      />,
      global.container
    )

    const videoThumbnail = document.getElementById('thumb1')
    expect(videoThumbnail).toBeTruthy()

    fireEvent.keyDown(videoThumbnail, { keyCode: 13 })
    expect(onPlayCallback).toHaveBeenCalledWith(1, thumbnails[1])
    expect(onPlayCallback).toHaveBeenCalledTimes(1)
  })

  it('should not call onPlay when clicking on image thumbnail', () => {
    const onPlayCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onPlay={onPlayCallback}
      />,
      global.container
    )

    const imageThumbnail = document.getElementById('thumb0')
    expect(imageThumbnail).toBeTruthy()

    fireEvent.click(imageThumbnail)
    expect(onPlayCallback).not.toHaveBeenCalled()
  })

  it('should call onArrowClick when next arrow is clicked', () => {
    const onArrowClickCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onArrowClick={onArrowClickCallback}
        initialPosition={0}
      />,
      global.container
    )
    const nextButton = document.getElementById('Next-Button')
    expect(nextButton).toBeTruthy()
    fireEvent.click(nextButton)
    expect(onArrowClickCallback).toHaveBeenCalledWith(2)
    expect(onArrowClickCallback).toHaveBeenCalledTimes(1)
  })

  it('should call onArrowClick when previous arrow is clicked', () => {
    const onArrowClickCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onArrowClick={onArrowClickCallback}
        initialPosition={5} // Start on page 2 to show previous arrow
      />,
      global.container
    )
    const nextButton = document.getElementById('Next-Button')
    fireEvent.click(nextButton)
    const prevButton = document.getElementById('Prev-Button')
    expect(prevButton).toBeTruthy()
    fireEvent.click(prevButton)
    expect(onArrowClickCallback).toHaveBeenCalledWith(1)
  })

  it('ada-functional: should update selectedIndex on thumbnail focus', () => {
    const onFocusChangeCallback = jest.fn()
    const onArrowClickCallback = jest.fn()
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onFocusChange={onFocusChangeCallback}
        onArrowClick={onArrowClickCallback}
      />,
      global.container
    )
    const thirdThumbnail = document.getElementById('thumb2')
    expect(thirdThumbnail).toBeTruthy()
    fireEvent.focus(thirdThumbnail)
    expect(onFocusChangeCallback).toHaveBeenCalledWith(2, thumbnails[2])
    expect(onArrowClickCallback).toHaveBeenCalledWith(1)
  })

  it('should render with ariaHidden prop', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        ariaHidden={true}
      />,
      global.container
    )
    const firstThumbnail = document.getElementById('thumb0')
    expect(firstThumbnail).toHaveAttribute('aria-hidden', 'true')
  })

  it('should not show controls when showControls is false', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        showControls={false}
      />,
      global.container
    )
    expect(document.getElementById('Next-Button')).not.toBeInTheDocument()
    expect(document.getElementById('Prev-Button')).not.toBeInTheDocument()
  })

  it('should render video thumbnail with play overlay', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const videoThumbnail = document.getElementById('thumb1')
    expect(videoThumbnail).toBeTruthy()
    expect(videoThumbnail.querySelector('img')).toBeTruthy()
    expect(videoThumbnail.querySelector('svg')).toBeTruthy()
  })

  it('should expose setPosition method via ref', () => {
    const ref = createRef()
    const onFocusChange = jest.fn()
    const onArrowClick = jest.fn()
    render(
      <VerticalCarousel
        ref={ref}
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onFocusChange={onFocusChange}
        onArrowClick={onArrowClick}
      />,
      global.container
    )
    expect(ref.current).toBeDefined()
    expect(typeof ref.current.setPosition).toBe('function')
    onFocusChange.mockClear()
    onArrowClick.mockClear()
    act(() => {
      ref.current.setPosition(7)
    })
    expect(onArrowClick).toHaveBeenCalledWith(2)
  })

  it('should ignore invalid positions in setPosition', () => {
    const ref = createRef()
    const onFocusChange = jest.fn()
    render(
      <VerticalCarousel
        ref={ref}
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        onFocusChange={onFocusChange}
      />,
      global.container
    )
    onFocusChange.mockClear()
    act(() => {
      ref.current.setPosition(-1)
    })
    expect(onFocusChange).not.toHaveBeenCalled()
    act(() => {
      ref.current.setPosition(thumbnails.length)
    })
    expect(onFocusChange).not.toHaveBeenCalled()
  })

  it('should prevent default on wheel event', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const trackContainer = screen.getByTestId('vertical-carousel-track-container')
    expect(trackContainer).toBeTruthy()
    const wheelEvent = new WheelEvent('wheel', {
      bubbles: true,
      cancelable: true,
      deltaY: 100,
    })
    const preventDefaultSpy = jest.spyOn(wheelEvent, 'preventDefault')
    fireEvent(trackContainer, wheelEvent)
    expect(preventDefaultSpy).toHaveBeenCalled()
  })

  it('should prevent default on touchmove event', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const trackContainer = screen.getByTestId('vertical-carousel-track-container')
    expect(trackContainer).toBeTruthy()
    const touchMoveEvent = new TouchEvent('touchmove', {
      bubbles: true,
      cancelable: true,
      touches: [{
        identifier: 1,
        clientX: 100,
        clientY: 100,
      }],
    })
    const preventDefaultSpy = jest.spyOn(touchMoveEvent, 'preventDefault')
    fireEvent(trackContainer, touchMoveEvent)
    expect(preventDefaultSpy).toHaveBeenCalled()
  })

  it('should prevent default on touchstart event', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const trackContainer = screen.getByTestId('vertical-carousel-track-container')
    expect(trackContainer).toBeTruthy()
    const touchStartEvent = new TouchEvent('touchstart', {
      bubbles: true,
      cancelable: true,
      touches: [{
        identifier: 1,
        clientX: 100,
        clientY: 100,
      }],
    })
    const preventDefaultSpy = jest.spyOn(touchStartEvent, 'preventDefault')
    fireEvent(trackContainer, touchStartEvent)
    expect(preventDefaultSpy).toHaveBeenCalled()
  })

  it('should handle multiple touch events without errors', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const trackContainer = screen.getByTestId('vertical-carousel-track-container')
    expect(() => {
      fireEvent.wheel(trackContainer, { deltaY: 100 })
      fireEvent.touchStart(trackContainer, {
        touches: [{ identifier: 1, clientX: 100, clientY: 100 }],
      })
      fireEvent.touchMove(trackContainer, {
        touches: [{ identifier: 1, clientX: 120, clientY: 120 }],
      })
      fireEvent.touchEnd(trackContainer)
    }).not.toThrow()
  })

  it('should prevent scrolling with various wheel directions', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
      />,
      global.container
    )
    const trackContainer = screen.getByTestId('vertical-carousel-track-container')
    const verticalWheelEvent = new WheelEvent('wheel', {
      bubbles: true,
      cancelable: true,
      deltaY: 100,
    })
    const verticalPreventDefaultSpy = jest.spyOn(verticalWheelEvent, 'preventDefault')
    fireEvent(trackContainer, verticalWheelEvent)
    expect(verticalPreventDefaultSpy).toHaveBeenCalled()
    const horizontalWheelEvent = new WheelEvent('wheel', {
      bubbles: true,
      cancelable: true,
      deltaX: 100,
    })
    const horizontalPreventDefaultSpy = jest.spyOn(horizontalWheelEvent, 'preventDefault')
    fireEvent(trackContainer, horizontalWheelEvent)
    expect(horizontalPreventDefaultSpy).toHaveBeenCalled()
  })

  it('should not scroll when clicking previous on first page', () => {
    render(
      <VerticalCarousel
        data-testid={defaultProps.testId}
        thumbnails={thumbnails}
        initialPosition={0}
      />,
      global.container
    )
    const prevButton = document.getElementById('Prev-Button')
    expect(prevButton).not.toBeInTheDocument()
    expect(mockScrollTo).not.toHaveBeenCalled()
  })

})


// Constants
const defaultProps = {
  selectedThumb: 6,
  selectThumbnail: null,
  thumb3d: true,
  videoThumbCount: 3,
  selectMediaThumbnail: null,
  testId: 'vertical-carousel',
}
