import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { useBreakpoint } from '../../index'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { HeroCarousel } from './HeroCarousel'
import { heroDocs } from './HeroCarousel.docs'

export default {
  title: 'Components/Carousels/HeroCarousel',
  component: HeroCarousel,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  args: {
    timerAction: true,
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.heroCarousel,
    },
    docs: {
      description: {
        component: heroDocs,
      },
    },
  },
  argTypes: {
    children: {
      table: { category: 'Markup' },
      description: 'The tile content to be displayed in the hero banner',
    },
    lazyLoad: {
      table: { category: 'Dynamic options' },
      description: 'The tile content to be displayed in the hero banner',
    },
    timerAction: {
      table: { category: 'Dynamic options' },
      description: 'Should animation play.',
      defaultValue: true,
    },
    slideCallback: {
      table: { category: 'Callbacks' },
      action: 'Slide triggered',
      description: 'Callback function for when a slide transition has completed. Returns the index of the tile that has just completed. Default is empty function.',
    },
    transitionDelay: {
      table: { category: 'Dynamic options' },
      description: 'Determines the length of time between slide transitions in ms. Defaults to 5000.',
      control: { disable: true },
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    showArrows: {
      table: { category: 'Dynamic options' },
      description: 'Determines whether arrows should be shown or not in Carousel. Defaults to true.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    className: {
      table: { category: 'DEPRECATED' },
      description: 'Please use customCSS.',
    },
    size: {
      table: { category: 'DEPRECATED' },
      description: 'Changes appearance of timer and arrows of component.',
    },
    type: {
      table: { category: 'Appearance' },
      description: 'Determines whether hero is the standard hero size or the 70/30 hero size.',
    },
    height: {
      table: { category: 'Functionality' },
      description: 'Send height to prevent the layout shifting. Height prop pass as a number.',
    },
  },
}

const imgItems = [
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_807x320.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner2_807x320.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner3_807x320.jpg',
    alt: 'image',
  },
]

const HeroCarouselComponent = (args) => (
  <HeroCarousel
    {...args}
  >
    {imgItems.map((item, i) => (
      <img
        src={item.url}
        alt={item.alt}
        key={`${i}-img`}
      />
    ))}
  </HeroCarousel>
)

export const Base = HeroCarouselComponent.bind({})

const HeroCarousel7030 = (args) => {
  const breakpoint = useBreakpoint()
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: `${breakpoint === 'sm' || breakpoint === 'xs' ? 'wrap' : 'initial'}`,
      }}
    >
      <div
        style={{ width: '1000px', border: '2px solid red', flex: '0 0 70%' }}
      >
        HERE IS MORE CONTENT
      </div>
      <div>
        <HeroCarousel
          type="7030"
          {...args}
        >
          {imgItems.map((item, i) => (
            <img
              src={item.url}
              alt={item.alt}
              key={`${i}-img`}
            />
          ))}
        </HeroCarousel>
      </div>
    </div>
  )
}

export const PartialView = HeroCarousel7030.bind({})

PartialView.args = {
  size: 'lg',
}

const imgItem = [
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_807x320.jpg',
    alt: 'Alt example 1',
  },
  {
    url: '',
    alt: 'Alt example 2',
  },
  {
    url: '',
    alt: 'Alt example 3',
  },
]

export const AltTextExample = (args) => (
  <HeroCarousel
    {...args}
  >
    {imgItem.map((item, i) => (
      <img
        src={item.url}
        alt={item.alt}
        key={`${i}-img`}
      />
    ))}
  </HeroCarousel>
)

AltTextExample.args = {
  size: 'lg',
  showArrows: true,
  timerAction: true,
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.herocarousel.id}
/>
