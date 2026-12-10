import React from 'react'
import { fn } from 'storybook/test'
import { adaComplianceAxeCoreStatus } from '../../../stories/adaComplianceStatusConfig'
import { VerticalCarouselWithImageCarousel } from '../VerticalCarousel.stories'
import { ImageCarousel } from './ImageCarousel'
export default {
  title: 'Components/Carousels/ImageCarousel',
  component: ImageCarousel,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.imageCarousel,
    },
  },
  argTypes: {
    ref: {
      table: { category: 'Callbacks' },
      description: 'Pass a ref for Imperative functions to manipulate carousel from external source.',
    },
    initialPosition: {
      table: { category: 'Props' },
      description: 'Sets initial index for internal state value.',
    },
    onPositionChange: {
      table: { category: 'Callbacks' },
      description: 'Called whenever the current position changes',
    },
    onPlay: {
      table: { category: 'Callbacks' },
      description: 'If child mediaType is video, this callback can be triggered from click.',
    },
    preRenderRange: {
      table: { category: 'Props' },
      description: 'A blank div is rendered by default for each child. Use this to control rendering around the currently selected index. During animation, all items between the starting index (0) and the target index will be rendered and remain so until unmounted.',
    },
    children: {
      table: { category: 'Props' },
      description: 'Images',
    },
    showArrows: {
      table: { category: 'Props' },
      description: 'Toggle arrow controls',
    },
    showDots: {
      table: { category: 'Props' },
      description: 'Toggle dot controls',
    },
  },
}

const imgItems = [
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/E070C60B-5D5A-40B2-9AFB041BBBD6FC19_sc7',
    alt: 'Image 1',
    mediaType: 'image',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/CA534AFD-4B08-4A1C-91D1869AD07ADB04_sc7',
    alt: 'Image 2',
    mediaType: 'video',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/5F2225D8-ADD3-4E8D-BA15FD96E5A65FC9_sc7',
    alt: 'Image 3',
    mediaType: 'image',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/s1220716_sc7',
    alt: 'Image 4',
    mediaType: 'image',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/5583C7F3-FEEA-40F7-9040BC71A3FE6FC9_sc7',
    alt: 'Image 5',
    mediaType: 'image',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/CE05045D-1F3B-4882-97D9D351F3AAC18E_sc7',
    alt: 'Image 6',
    mediaType: 'image',
  },
]

// Standard Story
const ImageCarouselStory = (args) => (
  <ImageCarousel
    {...args}
  >
    {imgItems.map((img, index) => (
      <img
        key={index}
        src={img.url}
        alt={img.alt}
        mediaType={img.mediaType}
        style={{ width: '100%' }}
      />
    ))}
  </ImageCarousel>
)

export const Base = ImageCarouselStory.bind({})
Base.args = {
  onPositionChange: fn(),
  onPlay: fn(),
}

export { VerticalCarouselWithImageCarousel }
