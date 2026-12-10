import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Rating } from './Rating'
import { ratingDocs } from './Rating.docs'

export default {
  title: 'Components/Forms/Rating',
  component: Rating,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    backgrounds: {
      values: [
        { name: 'white', value: '#fff' },
        { name: 'gray', value: '#898' },
        { name: 'black', value: '#000' },
      ],
    },
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.rating,
    },
    docs: {
      description: {
        component: ratingDocs,
      },
    },
  },
  args: {
    rating: 2.5,
    size: 'md',
    showLabel: true,
    position: 'top',
    ratingTooltipContent: null,
    starsAriaLabel: '',
    reviewAriaLabel: '',
    noOfReviews: 5,
    customCSS: '',
    id: '',
    showPopover: true,
    emptyStarBgColor: 'white',
  },
  argTypes: {
    size: {
      table: { category: 'Appearance' },
      description: 'these are the possible sizes for the Rating component.',
    },
    position: {
      table: { category: 'Appearance' },
      description: 'there are four possible position for tooltip in Rating component',
    },
    reviewCallback: {
      action: 'review callback clicked',
      table: { category: 'Callbacks' },
      description: 'callback function on click of review text. Parameters sent with callback (event)',
    },
    rating: {
      table: { category: 'Functionality' },
      description: 'Send a float value for rating that has up to two digits accuracy. For example, 2.78 would be acceptable.',
    },
    ratingTooltipContent: {
      table: { category: 'Functionality' },
      description: 'Set content inside the tooltip of rating stars',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    showLabel: {
      table: { category: 'Appearance' },
      description: 'Pass true label will appear',
    },
    reviewAriaLabel: {
      table: { category: 'ADA' },
      description: 'set aria label on review text ',
    },
    starsAriaLabel: {
      table: { category: 'ADA' },
      description: 'set aria label on stars ',
    },
    noOfReviews: {
      table: { category: 'Functionality' },
      description: 'number of reviews; can be a number or a string',
    },
    reviewsText: {
      table: { category: 'Functionality' },
      description: 'Text used after the noOfReviews following the rating stars.',
    },
    reviewsURL: {
      table: { category: 'Functionality' },
      description: 'Link for reviews',
    },
    tabIndex: {
      table: { category: 'Functionality' },
      description: 'Optional control for tabindex',
    },
    showCaret: {
      table: { category: 'Functionality' },
      description: 'Shows caret arrow beside the rating stars.',
    },
    tooltipMinWidth: {
      table: { category: 'Appearance' },
      description: 'Min width of the rating tooltip',
    },
    showPopover: {
      table: { category: 'Appearance' },
      description: 'Pass true Popover will appear',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    className: {
      table: { category: 'DEPRECATED' },
      description: 'Please use customCSS.',
    },
    emptyStarBgColor: {
      table: { category: 'Appearance' },
      description: 'This is  the background colour set for the Empty Star of Rating component.',
    },
  },
}

const RatingStory = (args) => (
  <Rating
    reviewsURL="https://www.staples.com"
    {...args}
    ratingTooltipContent={
      <>
        <p>
          4.5
        </p>
      </>
    }
  />
)

export const Base = RatingStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.rating.id}
/>
