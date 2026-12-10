import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Image } from './Image'

export default {
  title: 'Components/Display/Images',
  component: Image,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.images,
    },
  },
  args: {
    images: [],
    lazyload: false,
    altText: '',
    id: '',
    customCSS: null,
  },

  argTypes: {
    height: {
      table: { category: 'Appearance' },
      description: 'Set the height of the component.',
    },
    width: {
      table: { category: 'Appearance' },
      description: 'Set the width of the component.',
    },
    images: {
      table: { category: 'Appearance' },
      description: 'Where you specify the actual image assets for use on site. The Picture tag assumes art direction. If you just need to scale down a single image, use the ResImg component instead.',
    },
    lazyload: {
      table: { category: 'Appearance' },
      description: 'determines whether or not to use lazysizes API or simply embed the image.',
    },
    srcMedia: {
      table: { category: 'Appearance' },
      description: 'Where the associated media queries are specified.',
    },
    src: {
      table: { category: 'Appearance' },
      description: 'It represent the src of the Image component.',
    },
    isInPictureTag: {
      table: { category: 'Appearance' },
      description: 'Boolean. Default isInPictureTag is false.',
    },
    ariaLabel: {
      table: { category: 'Attributes' },
      description: 'It represent ariaLabel of Image.',
    },
    ariaLabelledby: {
      table: { category: 'Attributes' },
      description: 'It represent ariaLabelledby of Image.',
    },
    tabIndex: {
      table: { category: 'Attributes' },
      description: 'tabIndex of Image.',
    },
    altText: {
      table: { category: 'ADA' },
      description: 'ALT text for the image.',
    },
    onImgLoad: {
      table: { category: 'Callback' },
      description: 'Callback fires onLoad of image. It will return true or false when image get uploads. Parameters sent with callback (event, value)',
      action: 'image loaded',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'optional id',
    },
  },
}

const images = ['http://assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_807x320.jpg']

const ImagesStory = (args) => (
  <Image
    {...args}
    images={images}
  />
)

export const Base = ImagesStory.bind({})

export const CustomCSS = ImagesStory.bind({})
CustomCSS.args = {
  altText: 'Custom styled promotional banner',
  customCSS: `
    max-width: 640px;
    border: 4px solid #cc0000;
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);

    &:hover {
      opacity: 0.82;
    }

    @media (max-width: 600px) {
      border-width: 2px;
      border-radius: 0;
    }
  `,
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.image.id}
/>
