/* eslint-disable no-console */
import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Rating } from '../Rating/Rating'
import { ThumbNailCarousel } from './ThumbNailCarousel'
import { thumbNailCarouselDocs } from './ThumbNailCarousel.docs'

const RatingContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
const HeadingContent = styled.div`
  font-size: 16px;
  font-weight: 500;
  margin: 10px 0 5px;
  font-family: 'Motiva-Medium', 'Motiva', 'Helvetica', Arial, sans-serif;
`
const TextContent = styled.div`
  font-size: 16px;
  font-weight: 300;
  line-height: 24px;
  max-height: 523px;
  font-family: 'Motiva-Light', 'Motiva', 'Helvetica', Arial, sans-serif;
`

export default {
  title: 'Components/Carousels/ThumbNailCarousel',
  component: ThumbNailCarousel,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    // describing of each control field
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Sets the arrow size for the component.',
    },
    title: {
      table: { category: 'Appearance' },
      description: 'The title for the component.',
    },
    showControls: {
      table: { category: 'Appearance' },
      description: 'Shows the arrow controls for the component.',
    },
    dots: {
      table: { category: 'Appearance' },
      description: 'Shows pagination dots for component.',
    },
    thumbnails: {
      table: { category: 'Appearance' },
      description: '(array of objects) an array of all thumbnails including the following key/values, src, alt and title.',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'The items in the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    onArrowClick: {
      table: { category: 'Callback' },
      description: 'Callback function called whenever user navigates via the arrows or swipe.',
      action: 'Carousel arrow clicked or swiped.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.thumbNailCarousel,
    },
    docs: {
      description: {
        //  component: 'Thumbnails are small images, showing the content of each slide.'
        component: thumbNailCarouselDocs,
      },
    },
  },
}

const imgItems = [
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125750_sc7?wid=320&hei=320',
    alt: 'image 1',
    title: 'image 1',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125751_sc7?wid=320&hei=320',
    alt: 'image 2',
    title: 'image 2',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125752_sc7?wid=320&hei=320',
    alt: 'image 3',
    title: 'image 3',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125753_sc7?wid=320&hei=320',
    alt: 'image 4',
    title: 'image 4',
  },

  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125754_sc7?wid=320&hei=320',
    alt: 'image 5',
    title: 'image 5',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125755_sc7?wid=320&hei=320',
    alt: 'image 6',
    title: 'image 6',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125756_sc7?wid=320&hei=320',
    alt: 'image 7',
    title: 'image 7',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125757_sc7?wid=320&hei=320',
    alt: 'image 8',
    title: 'image 8',
  },
  {
    url: 'https://www.staples-3p.com/s7/is/image/Staples/sp42125758_sc7?wid=320&hei=320',
    alt: 'image 9',
    title: 'image 9',
  },
]

const arrowCallbackFn = (e) => {
  console.log('page', e)
}

const ThumbNailCarouselStory = (args) => (
  <ThumbNailCarousel
    {...args}
    onArrowClick={arrowCallbackFn}
  >
    <div>
      <RatingContent>
        <div>
          <Rating
            noOfReviews={5}
            rating={2.5}
            ratingTooltipContent={
              <>
                <p>
                  <a
                    href="https://www.google.com"
                  >
                    4.5
                  </a>
                </p>
              </>
            }
            reviewCallback={() => {}}
            showLabel
          />
        </div>
        <div>
          Posted Aug 27, 2020
        </div>
      </RatingContent>
      <HeadingContent>
        Excellent
      </HeadingContent>
      <TextContent>
        {`They sound good, the ANC is very good. Comfortable, but not a secure
        enough fit to use them while exercising. Connected to my cell phone
        they're very good. If they are also connected to my MacBook then the
        sound will twitch on occasion. If they're connected to my PC (alone or
        w/ phone as well, they will outright CRASH after a few minutes and the
        headset reboots itself.`}
      </TextContent>
    </div>
  </ThumbNailCarousel>
)

export const Base = ThumbNailCarouselStory.bind({})
Base.args = {
  thumbnails: imgItems,
  title: 'Customer Photos',
  children: null,
  dots: true,
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.thumbnailcarousel.id}
/>
