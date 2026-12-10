import { render, screen, fireEvent, act, waitFor } from '@testing-library/react'
import React, { createRef } from 'react'
import { ImageCarousel } from './ImageCarousel'

describe('ImageCarousel Component', () => {
    const sampleImages = [
        { src: 'img1.jpg', alt: 'Image 1', mediaType: 'image' },
        { src: 'img2.jpg', alt: 'Image 2', mediaType: 'video' },
        { src: 'img3.jpg', alt: 'Image 3', mediaType: 'image' },
    ]

    const renderCarousel = (props = {}) =>
        render(
            <ImageCarousel {...props}>
                {sampleImages.map((img, i) => (
                    <img
                      key={i}
                      src={img.src}
                      alt={img.alt}
                      mediaType={img.mediaType}
                      data-testid={`carousel-image-${i}`}
                    />
                ))}
            </ImageCarousel>
        )

    it('axe-core: ImageCarousel', async () => {
        const { container } = renderCarousel({ showArrows: true, showDots: true })

        const results = await axeCore(container)
        expect(results.violations).toHaveLength(0)
    })

    it('renders correctly with basic props', () => {
        renderCarousel({ showArrows: true, showDots: true })
        expect(screen.getByTestId('carousel-wrapper')).toBeInTheDocument()
        expect(screen.getByLabelText('Previous button')).toBeInTheDocument()
        expect(screen.getByLabelText('Next button')).toBeInTheDocument()
        const dotsWrapper = screen.getByTestId('dots-wrapper')
        const dots = dotsWrapper.querySelectorAll('div') // Assuming each dot is a div
        expect(dots.length).toBe(3) // 3 dots for 3 images
        const firstImageContainer = screen.getByLabelText('image-desc-0')
        expect(firstImageContainer).toHaveAttribute('aria-hidden', 'false')
        expect(firstImageContainer).toHaveAttribute('role', 'group')
    })

    it('navigates images when clicking next or previous arrows', () => {
        renderCarousel({ showArrows: true, showDots: true })
        const nextArrow = screen.getByLabelText('Next button')
        const prevArrow = screen.getByLabelText('Previous button')
        expect(screen.getByLabelText('image-desc-0')).toHaveAttribute('aria-hidden', 'false')
        fireEvent.click(nextArrow)
        expect(screen.getByLabelText('image-desc-1')).toHaveAttribute('aria-hidden', 'false')
        fireEvent.click(nextArrow)
        expect(screen.getByLabelText('image-desc-2')).toHaveAttribute('aria-hidden', 'false')
        fireEvent.click(nextArrow)
        expect(screen.getByLabelText('image-desc-0')).toHaveAttribute('aria-hidden', 'false')
        fireEvent.click(prevArrow)
        expect(screen.getByLabelText('image-desc-2')).toHaveAttribute('aria-hidden', 'false')
    })

    it('navigates images when clicking dots', () => {
        renderCarousel({ showArrows: true, showDots: true })
        const dotsWrapper = screen.getByTestId('dots-wrapper')
        const dots = dotsWrapper.querySelectorAll('div')
        fireEvent.click(dots[1])
        expect(screen.getByLabelText('image-desc-1')).toHaveAttribute('aria-hidden', 'false')
        fireEvent.click(dots[2])
        expect(screen.getByLabelText('image-desc-2')).toHaveAttribute('aria-hidden', 'false')
    })

    it('calls onPositionChange callback when image changes', async () => {
        const handleChange = jest.fn()
        renderCarousel({ showArrows: true, onPositionChange: handleChange })
        const nextArrow = screen.getByLabelText('Next button')
        await fireEvent.click(nextArrow)
        await fireEvent.click(nextArrow)
        expect(handleChange).toHaveBeenCalledTimes(3)
        expect(handleChange).toHaveBeenNthCalledWith(1, 0) // initial
        expect(handleChange).toHaveBeenNthCalledWith(2, 1) // first click
        expect(handleChange).toHaveBeenNthCalledWith(3, 2) // second click
    })

    it('hides arrows and dots when props are false', () => {
        renderCarousel({ showArrows: false, showDots: false })
        expect(screen.queryByLabelText('Previous button')).not.toBeInTheDocument()
        expect(screen.queryByLabelText('Next button')).not.toBeInTheDocument()
        expect(screen.queryByTestId('dots-wrapper')).toHaveAttribute('aria-hidden', 'true')
    })

    it('calls onPlay callback when clicking video overlay', async () => {
        jest.useFakeTimers()
        const handlePlay = jest.fn()
        renderCarousel({ showArrows: true, showDots: true, onPlay: handlePlay })
        const nextArrow = screen.getByLabelText('Next button')
        await fireEvent.click(nextArrow)
        const playOverlay = screen.getByTestId('play-overlay-1')
        fireEvent.click(playOverlay)
        expect(handlePlay).toHaveBeenCalledTimes(1)
        expect(handlePlay).toHaveBeenCalledWith(1)
        const rippleImmediate = screen.getByTestId('ripple')
        expect(rippleImmediate).toBeInTheDocument()
        act(() => {
            jest.advanceTimersByTime(600)
        })
        const ripple = screen.queryByTestId('ripple')
        expect(ripple).not.toBeInTheDocument()
        jest.useRealTimers()
    })

    it('handles nested children by correctly finding image element', () => {
        render(
            <ImageCarousel showArrows>
                <div>
                    <figure>
                        <img
                          src="nested.jpg"
                          alt="Nested"
                          mediaType="image"
                          data-testid="nested-img"
                        />
                    </figure>
                </div>
            </ImageCarousel>
        )
        expect(screen.getByTestId('nested-img')).toBeInTheDocument()
    })

    it('returns null gracefully when no image element exists', () => {
        const { container } = render(
            <ImageCarousel showArrows>
                {null}
                {undefined}
                {'Plain text child'}
                <div>
                    <span>Just a span</span>
                </div>
            </ImageCarousel>
        )
        const images = container.querySelectorAll('img')
        expect(images.length).toBe(0)
        expect(container).toBeInTheDocument()
    })


    const renderCarousel2 = (props = {}) => {
        const ref = createRef()
        render(
            <ImageCarousel
              ref={ref}
              {...props}
            >
                {sampleImages.map((img, i) => (
                    <img
                      key={i}
                      src={img.src}
                      alt={img.alt}
                      data-testid={`carousel-img-${i}`}
                    />
                ))}
            </ImageCarousel>
        )
        return ref
    }

    it('resets index to 0 when target index is not a number (NaN case)', async () => {
        const ref = renderCarousel2({ showDots: true })
        let firstImage = screen.getByLabelText('image-desc-0')
        expect(firstImage).toHaveAttribute('aria-hidden', 'false')
        const dotsWrapper = screen.getByTestId('dots-wrapper')
        const dots = dotsWrapper.querySelectorAll('div')
        fireEvent.click(dots[1])
        act(() => {
            ref.current.setPosition('abc')
        })
        await waitFor(() => {
            firstImage = screen.getByLabelText('image-desc-0')
            expect(firstImage).toHaveAttribute('aria-hidden', 'false')
        })

    })


})
