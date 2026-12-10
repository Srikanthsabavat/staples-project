import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { Link } from '../Link/Link'
import { CarouselTitle } from './CarouselTitle'

export default {
  title: 'Components/Carousels/CarouselTitle',
  component: CarouselTitle,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.carouselTitle,
    },
  },
  argTypes: {
    children: {
      table: { category: 'Functionality' },
      description: 'Should include any components (Link, Button, other) that should be placed after the text.',
    },
    text: {
      table: { category: 'Appearance' },
      description: 'The title text that will be placed in an h2.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'The title text can be either sm or lg.',
    },
    align: {
      table: { category: 'Appearance' },
      description: 'Will align the title element left, center or right.',
    },
    direction: {
      table: { category: 'Appearance' },
      description: 'should the title and link/button stack in a column or sit side-by-side in a row.',
    },
    height: {
      table: { category: 'Functionality' },
      description: 'Send height to prevent the layout shifting. Height prop pass as a number',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    id: {
      table: { category: 'Markup' },
      description: 'To customize the id',
    },
  },
  args: {},
}

const CarouselTitleStory = (args) => (
  <CarouselTitle
    {...args}
  >
    <Link
      href="/"
    >
      Example Link
    </Link>
    <Button
      size="sm"
    >
      Example Button
    </Button>
  </CarouselTitle>
)

export const Base = CarouselTitleStory.bind({})

Base.args = {
  id: 'CarouselTitle-story1',
  align: 'center',
  text: 'Carousel Title',
}

const CarouselTitleWithLink = (args) => (
  <CarouselTitle
    {...args}
  >
    <Link
      href="/"
    >
      Example Link
    </Link>
  </CarouselTitle>
)

export const TitleWithLink = CarouselTitleWithLink.bind({})

TitleWithLink.args = {
  id: 'CarouselTitle-story2',
  align: 'left',
  text: 'Carousel Title with Link',
}

const CarouselTitleLong = (args) => (
  <CarouselTitle
    {...args}
  >
    <Button
      size="sm"
    >
      Example Button
    </Button>
    <Link
      href="/"
    >
      Example Link
    </Link>
  </CarouselTitle>
)

export const TitleLong = CarouselTitleLong.bind({})

TitleLong.args = {
  id: 'CarouselTitle-story3',
  align: 'center',
  direction: 'column',
  text: 'Very Long Title with a button and a link to show worst case when the title is very long.',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.carouseltitle.id}
/>
