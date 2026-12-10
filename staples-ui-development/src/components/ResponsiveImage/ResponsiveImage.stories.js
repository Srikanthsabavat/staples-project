import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { ResponsiveImage } from './ResponsiveImage'

export default {
  title: 'Components/Display/ResponsiveImages',
  component: ResponsiveImage,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.responsiveImages,
    },
  },
  args: {
    images: [],
    lazyload: false,
    altText: '',
    id: '',
    customCSS: null,
    onImgLoad: null,
  },

  argTypes: {
    images: {
      table: { category: 'Appearance' },
      description: 'Where you specify the actual image assets for use on site. The Picture tag assumes art direction. If you just need to scale down a single image, use the ResImg component instead.',
    },
    lazyload: {
      table: { category: 'Appearance' },
      description: 'determines whether or not to use lazysizes API or simply embed the image.',
    },
    altText: {
      table: { category: 'ADA' },
      description: 'ALT text for the image.',
    },
    imagePath: {
      table: { category: 'Appearance' },
      description: 'The `<Picture>` component assumes that all images in the srcset come from the same domain. Here is where you specify JUST the domain the assets come from.',
    },
    srcMedia: {
      table: { category: 'Appearance' },
      description: 'Where the associated media queries are specified',
    },
    onImgLoad: {
      table: { category: 'Callback' },
      description: 'Callback fires onLoad of image. It will return true or false when image get uploads. Parameters sent with callback (event, value)',
      action: 'image loaded',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    id: {
      table: { category: 'Markup' },
      description: 'optional id',
    },
  },
}

const images = ['//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_240x240.jpg', '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_585x230.jpg', '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_807x320.jpg']

const ResponsiveImagesStory = (args) => (
  <ResponsiveImage
    {...args}
    images={images}
  />
)

export const Base = ResponsiveImagesStory.bind({})

export const CustomCSS = ResponsiveImagesStory.bind({})
CustomCSS.args = {
  altText: 'Responsive promotional banner with custom styling',
  customCSS: `
    max-width: 720px;
    padding: 12px;
    background: #f4f4f4;
    border: 3px solid #cc0000;
    border-radius: 8px;

    img {
      border-radius: 4px;
    }

    &:hover img {
      opacity: 0.82;
    }

    @media (max-width: 600px) {
      max-width: 320px;
      padding: 6px;
      border-width: 2px;
    }
  `,
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.responsiveimage.id}
/>
