/* eslint-disable no-console */
import React, { useRef } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Image } from '../Image/Image'
import { ImageCarousel } from './ImageCarousel/ImageCarousel'
import { VerticalCarousel } from './VerticalCarousel'
import { VerticalCarouselDocs } from './VerticalCarousel.docs'

export default {
  title: 'Components/Carousels/VerticalCarousel',
  component: VerticalCarousel,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.verticalCarousel,
    },
    docs: {
      description: {
        component: VerticalCarouselDocs,
      },
    },
  },
  argTypes: {
    selectedThumb: {
      table: { category: 'Appearance' },
      description: 'It will show selected thumb',
    },
    initialPosition: {
      table: { category: 'Props' },
      description: 'Sets initial index for internal state value.',
    },
    onFocusChange: {
      table: { category: 'Callbacks' },
      description: 'Callback function on select thumb. Parameters sent with callback (id, imageThumbnails[id]).',
      action: 'selectCallBackFn clicked',
    },
    onPlay: {
      table: { category: 'Callbacks' },
      description: 'Callback function on select 3d/video thumb, Parameters send with callback (thumb).',
      action: 'selected 3d/video',
    },
    onArrowClick: {
      table: { category: 'Callbacks' },
      description: 'Call back function for arrow. When click on the arrow then call ',
    },
    showControls: {
      table: { category: 'State Control' },
      description: 'Shows the arrow controls for the component.',
    },
    thumbnails: {
      table: { category: 'Appearance' },
      description: '(Array of objects) an array of all thumbnails including the following key/values: src: img file path, alt: alt tag for product, title: title of product, ariaLabel: aria-label of product, thumbnailNode: optional custom thumbnail content rendered inside the thumbnail slot',
    },
    ariaHidden: {
      table: { category: 'ADA' },
      description: 'Defaults to true, in order to skip the ADA compliance, send false in order to get the tabIndex / ADA working. Default is true.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'We can add custom css',
    },
  },
}

const thumbnails = [
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70',
    title: 'title 0',
    alt: 'alt 0',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196476_sc7?wid=70&hei=70',
    title: 'title 1',
    alt: 'alt 1',
    mediaType: 'video',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196475_sc7?wid=70&hei=70',
    title: 'title 2',
    alt: 'alt 2',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196474_sc7?wid=70&hei=70',
    title: 'title 3',
    alt: 'alt 3',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196473_sc7?wid=70&hei=70',
    title: 'title 4',
    alt: 'alt 4',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196481_sc7?wid=70&hei=70',
    title: 'title 5',
    alt: 'alt 5',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196479_sc7?wid=70&hei=70',
    title: 'title 6',
    alt: 'alt 6',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196478_sc7?wid=70&hei=70',
    title: 'title 7',
    alt: 'alt 7',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196482_sc7?wid=70&hei=70',
    title: 'title 8',
    alt: 'alt 8',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70',
    title: 'title 9',
    alt: 'alt 9',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196476_sc7?wid=70&hei=70',
    title: 'title 10',
    alt: 'alt 10',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196475_sc7?wid=70&hei=70',
    title: 'title 11',
    alt: 'alt 11',
    mediaType: 'image',
  },
  {
    src: 'https://www.staples-3p.com/s7/is/image/Staples/sp71196474_sc7?wid=70&hei=70',
    title: 'title 12',
    alt: 'alt 12',
    mediaType: 'image',
  },
]

const thumbnailsWithCustomNode = [
  {
    thumbnailNode: (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#4f46e5',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          fontWeight: 'bold',
        }}
      >
        PDF
      </div>
    ),
    title: 'custom thumbnail 0',
    alt: 'custom thumbnail 0',
    mediaType: 'image',
  },
  ...thumbnails.slice(1),
]

const arrowCallbackFn = (e) => {
  console.log('page', e)
}

const VerticalCarouselStory = (args) => (
  <div
    style={{ display: 'flex' }}
  >
    <VerticalCarousel
      selectedThumb={0}
      thumbnails={thumbnails}
      {...args}
      onArrowClick={arrowCallbackFn}
      onFocusChange={(a, b, c) => {
        console.log('change', a, b, c)
      }}
      onPlay={(a, b, c) => {
        console.log('play', a, b, c)
      }}
    />
  </div>
)

export const Base = VerticalCarouselStory.bind({
  onFocusChange: (a, b, c) => {
    console.log('change', a, b, c)
  },
  onPlay: (a, b, c) => {
    console.log('play', a, b, c)
  },
})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.verticalcarousel.id}
/>

export const WithCustomThumbnailNode = (args) => (
  <div
    style={{ display: 'flex' }}
  >
    <VerticalCarousel
      selectedThumb={0}
      thumbnails={thumbnailsWithCustomNode}
      {...args}
      onArrowClick={arrowCallbackFn}
      onFocusChange={(a, b, c) => {
        console.log('change', a, b, c)
      }}
      onPlay={(a, b, c) => {
        console.log('play', a, b, c)
      }}
    />
  </div>
)

const VerticalCarouselWithImageCarouselStoryDemo = (args) => {
  const carouselRef = useRef(null)
  const carouselRef2 = useRef(null)

  // When a thumbnail is focused, update the selected image
  const handleFocusChange = (index, thumb) => {
    console.log('Focus changed:', index, thumb)
    carouselRef?.current?.setPosition(index)
    carouselRef2?.current?.setPosition(index)
  }

  // For video thumbnails, log the play request
  const handlePlay = (thumb) => {
    console.log('Play video:', thumb)
  }

  return (
    <div
      style={{ display: 'flex', gap: '20px' }}
    >
      {/* Vertical Carousel controls the selection */}
      <VerticalCarousel
        ref={carouselRef}
        selectedThumb={0}
        thumbnails={thumbnails}
        {...args}
        onArrowClick={arrowCallbackFn}
        onFocusChange={handleFocusChange}
        onPlay={handlePlay}
      />

      {/* Image Carousel displays the selected image */}
      <div
        style={{ flex: 1, maxWidth: '500px' }}
      >
        <ImageCarousel
          ref={carouselRef2}
          {...args}
          onPositionChange={handleFocusChange}
          onPlay={handlePlay}
        >
          {thumbnails.map((img, index) => (
            <Image
              key={index}
              src={img.src}
              alt={img.alt}
              style={{ width: '100%' }}
              mediaType={img.mediaType}
            />
          ))}
        </ImageCarousel>
      </div>
    </div>
  )
}

const VerticalCarouselWithImageCarouselStory = (args) => (
  <VerticalCarouselWithImageCarouselStoryDemo
    {...args}
  />
)

export const VerticalCarouselWithImageCarousel = VerticalCarouselWithImageCarouselStory.bind({
  onFocusChange: (a, b, c) => {
    console.log('change', a, b, c)
  },
  onPlay: (a, b, c) => {
    console.log('play', a, b, c)
  },
})
