
import {
  render,
  screen,
  cleanup,
  fireEvent,
} from '@testing-library/react'
import React from 'react'
import { renderToString } from 'react-dom/server'
import renderer from 'react-test-renderer'
import { COMPONENT_STYLE_MIGRATION_COOKIE } from '../../utility/cookieConstants'
import { Image } from './Image'
import styles from './Image.module.scss'

const imageClassName = styles.image

describe('Images', () => {
  // Mock the picturefill function
  const picturefillMock = jest.fn()

  beforeEach(() => {
    picturefillMock.mockClear() // Mock the picturefill function on the global window object
    window.picturefill = picturefillMock
  })

  afterEach(() => {
    cleanup()
    document.cookie = `${COMPONENT_STYLE_MIGRATION_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
    delete window.picturefill
  })

  it('axe-core: Image', async () => {
    const { container } = render(
      <Image
        altText={defaultProps.altText}
        images={defaultProps.images}
        lazyload={false}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<Image />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without required prop', () => {
    render(
      <div data-testid={defaultProps.testId}>
        <Image images={defaultProps.images} />
      </div>,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render with prop', () => {
    render(
      <div data-testid={defaultProps.testId}>
        <Image
          images={defaultProps.images}
          altText={defaultProps.altText}
        />
      </div>,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('calls picturefill with correct parameters when necessary', () => {
    const { rerender } = render(
      <Image
        srcSet={['image1.jpg', 'image2.jpg']}
        src="image1.jpg"
        isInPictureTag={false}
      />
    )

    expect(picturefillMock).toHaveBeenCalledWith({
      reevaluate: true,
      elements: expect.arrayContaining([expect.any(HTMLImageElement)]),
    }) // Rerender with different props to test if picturefill is called again

    rerender(
      <Image
        srcSet={['image1.jpg', 'image2.jpg']}
        src="image2.jpg"
        isInPictureTag={false}
      />
    )

    expect(picturefillMock).toHaveBeenCalledTimes(2)
  })

  it('does not call picturefill when isInPictureTag is true', () => {
    render(
      <Image
        srcSet={['image1.jpg', 'image2.jpg']}
        src="image1.jpg"
        isInPictureTag={true}
      />
    )

    expect(picturefillMock).not.toHaveBeenCalled()
  })

  it('renders the actual image source when lazyload is true', () => {
    const altText = 'Test Image'
    const src = 'test-image.jpg'
    const width = '100'
    const height = '100'

    render(
      <Image
        altText={altText}
        src={src}
        width={width}
        height={height}
      />
    )

    const imgElement = screen.getByAltText(altText)

    expect(imgElement).toBeInTheDocument()
    expect(imgElement).toHaveAttribute('src', src)
    expect(imgElement).toHaveAttribute('loading', 'lazy')
    expect(imgElement).toHaveAttribute('width', width)
    expect(imgElement).toHaveAttribute('height', height)
  })

  it('renders actual image sources during SSR when lazyload is true', () => {
    const markup = renderToString(
      <Image
        altText="SSR Image"
        src="test-image.jpg"
        images={['test-image-2.jpg 2x']}
        lazyload
      />
    )

    const container = document.createElement('div')
    container.innerHTML = markup
    const imgElement = container.querySelector('img')

    expect(imgElement).toHaveAttribute('src', 'test-image.jpg')
    expect(imgElement).toHaveAttribute('srcset', 'test-image-2.jpg 2x')
    expect(imgElement).toHaveAttribute('loading', 'lazy')
  })

  it('uses the styled-components fallback by default', () => {
    render(
      <Image
        altText="Fallback image"
        width="50%"
        height="120px"
        className="consumer-image"
      />
    )

    const imgElement = screen.getByAltText('Fallback image')

    expect(imgElement).toHaveAttribute('data-sui', 'true')
    expect(imgElement).not.toHaveClass(imageClassName)
    expect(imgElement).not.toHaveClass('consumer-image')
    expect(Array.from(imgElement.classList).some(className => className.startsWith('sc-'))).toBe(true)
    expect(imgElement).toHaveAttribute('width', '50%')
    expect(imgElement).toHaveAttribute('height', '120px')
  })

  it('uses migrated CSS module styles when the migration cookie is enabled', () => {
    document.cookie = `${COMPONENT_STYLE_MIGRATION_COOKIE}=1; path=/`

    render(
      <Image
        altText="Sized image"
        width="50%"
        height="120px"
        className="consumer-image"
      />
    )

    const imgElement = screen.getByAltText('Sized image')

    expect(imgElement).toHaveAttribute('data-sui', 'true')
    expect(imgElement).toHaveClass(imageClassName)
    expect(imgElement).toHaveClass('consumer-image')
    expect(imgElement.style.getPropertyValue('--sui-image-width')).toBe('50%')
    expect(imgElement.style.getPropertyValue('--sui-image-height')).toBe('120px')
    expect(imgElement).toHaveAttribute('width', '50%')
    expect(imgElement).toHaveAttribute('height', '120px')
  })

  it('renders the specified srcSet and sizes when lazyload is false or visible', () => {
    const altText = 'Test Image'
    const srcSet = ''
    const sizes = ['100w', '200w']

    render(
      <Image
        altText={altText}
        srcSet={srcSet}
        srcMedia={sizes}
        lazyload={false}
      />
    )

    const imgElement = screen.getByAltText(altText)

    expect(imgElement).toBeInTheDocument()
    expect(imgElement).toHaveAttribute('srcSet', '')
    expect(imgElement).toHaveAttribute('data-srcset', '')
    expect(imgElement).toHaveAttribute('data-sizes', '100w ,200w')
    expect(imgElement).toHaveAttribute('sizes', '100w, 200w')
  })

  it('calls the onImgLoad callback when the image loads or errors', () => {
    const altText = 'Test Image'
    const onImgLoad = jest.fn()

    render(
      <Image
        altText={altText}
        onImgLoad={onImgLoad}
      />
    )

    const imgElement = screen.getByAltText(altText)
    fireEvent.load(imgElement)
    expect(onImgLoad).toHaveBeenCalledWith(expect.any(Object), true)
    fireEvent.error(imgElement)
    expect(onImgLoad).toHaveBeenCalledWith(expect.any(Object), false)
  })

  it('scopes customCSS in the migrated style path without passing it to the img element', () => {
    document.cookie = `${COMPONENT_STYLE_MIGRATION_COOKIE}=1; path=/`

    render(
      <Image
        altText="Custom image"
        customCSS="border-radius: 4px; &:hover { opacity: 0.5; }"
      />
    )

    const imgElement = screen.getByAltText('Custom image')
    const styleElement = document.getElementById('sui-custom-css')

    expect(imgElement).toHaveAttribute('data-sui', 'true')
    expect(imgElement).toHaveClass(imageClassName)
    expect(imgElement).not.toHaveAttribute('customCSS')
    expect(styleElement).toHaveAttribute('data-sui-custom-css', 'true')
    expect(styleElement.textContent).toContain('border-radius: 4px;')
    expect(styleElement.textContent).toContain(':hover')
  })

  // Write more test cases to cover other scenarios and prop combinations
})

// Constants
const defaultProps = {
  testId: 'Image',
  altText: 'marketing Text 1',
  images: [
    'http://assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_807x320.jpg',
  ],
}
