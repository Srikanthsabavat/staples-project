import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { COMPONENT_STYLE_MIGRATION_COOKIE } from '../../utility/cookieConstants'
import { ResponsiveImage } from './ResponsiveImage'
import styles from './ResponsiveImage.module.scss'

const responsiveImageClassName = styles['responsive-image']

const images = [
  '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_240x240.jpg',
  '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_585x230.jpg',
  '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_807x320.jpg',
]

describe('ResponsiveImages', () => {
  afterEach(() => {
    cleanup()
    document.cookie = `${COMPONENT_STYLE_MIGRATION_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
  })

  it('axe-core: ResponsiveImage', async () => {
    const { container } = render(
      <ResponsiveImage
        altText="Workspace banner"
        images={images}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <ResponsiveImage
        images={images}
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('uses the styled-components fallback by default', () => {
    render(
      <ResponsiveImage
        id="responsive-fallback"
        images={images}
        className="consumer-responsive-image"
      />
    )

    const wrapper = document.getElementById('responsive-fallback')

    expect(wrapper).toHaveAttribute('data-sui', 'true')
    expect(wrapper).not.toHaveClass(responsiveImageClassName)
    expect(wrapper).not.toHaveClass('consumer-responsive-image')
    expect(Array.from(wrapper.classList).some(className => className.startsWith('sc-'))).toBe(true)
  })

  it('uses migrated CSS module styles when the migration cookie is enabled', () => {
    document.cookie = `${COMPONENT_STYLE_MIGRATION_COOKIE}=1; path=/`

    render(
      <ResponsiveImage
        id="responsive-migrated"
        images={images}
        className="consumer-responsive-image"
      />
    )

    const wrapper = document.getElementById('responsive-migrated')

    expect(wrapper).toHaveAttribute('data-sui', 'true')
    expect(wrapper).toHaveClass(responsiveImageClassName)
    expect(wrapper).toHaveClass('consumer-responsive-image')
  })

  it('scopes customCSS in the migrated style path without passing it to the wrapper element', () => {
    document.cookie = `${COMPONENT_STYLE_MIGRATION_COOKIE}=1; path=/`

    render(
      <ResponsiveImage
        id="responsive-custom"
        images={images}
        customCSS="@media (max-width: 600px) { & { max-width: 400px; } }"
      />
    )

    const wrapper = document.getElementById('responsive-custom')
    const styleElement = document.getElementById('sui-custom-css')

    expect(wrapper).toHaveAttribute('data-sui', 'true')
    expect(wrapper).toHaveClass(responsiveImageClassName)
    expect(wrapper).not.toHaveAttribute('customCSS')
    expect(styleElement).toHaveAttribute('data-sui-custom-css', 'true')
    expect(styleElement.textContent).toContain('max-width: 400px;')
    expect(styleElement.textContent).toContain('@media (max-width: 600px)')
  })

  it('passes srcConfig through to Picture sources', () => {
    render(
      <ResponsiveImage
        altText="Configured source"
        images={images}
        srcConfig={[
          {
            media: '(min-width: 900px)',
            srcset: ['large.jpg 1x', 'large@2x.jpg 2x'],
            width: 900,
            height: 300,
          },
        ]}
      />
    )

    const configuredSource = document.querySelector(
      'source[media="(min-width: 900px)"]'
    )

    expect(
      configuredSource.getAttribute('data-srcset') ||
        configuredSource.getAttribute('srcset')
    ).toBe('large.jpg 1x, large@2x.jpg 2x')
    expect(configuredSource).toHaveAttribute('width', '900')
    expect(configuredSource).toHaveAttribute('height', '300')
  })

  /* // useless tests
  it("should render without required prop", () => {
    render(
      <ResponsiveImage
        data-testid={defaultProps.testId}
      />,
      global.container
    );
    expect(screen.getByTestId(defaultProps.testId)).toBeInTheDocument();
  });

  it("should render with prop", () => {
    render(
      <ResponsiveImage
        data-testid={defaultProps.testId}
        images={images}
        altText={defaultProps.altText}
      />,
      global.container
    );
    expect(screen.getByTestId(defaultProps.testId)).toBeInTheDocument();
  });
  */

})

// Constants
// const defaultProps = {
//   testId: "responsiveImage",
//   altText: "marketing Text 1"
// };
