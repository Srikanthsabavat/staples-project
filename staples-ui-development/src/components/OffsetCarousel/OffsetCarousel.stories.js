/* eslint-disable no-confusing-arrow */
import React, { useEffect, useRef, useState } from 'react'
import { RewardTitle, RewardHeader, RewardContainer, IconWrapper, TextWrapper, Text, RewardWrapper, Divider, Square, rainbow, squares, animals, rewards, ColorSwatch } from '../../doc-components/CarouselStoryComponents'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { ProductTileWrapper } from '../../doc-components/ProductTileExample'
import DropletDashedIcon from '../../icons/droplet-dashed'
import NoImageIcon from '../../icons/no-image'
import TagsCashIcon from '../../icons/tags-cash'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { CheckBox } from '../CheckBox/CheckBox'
import { Filter } from '../Filter/Filter'
import { CarouselTitle } from './CarouselTitle'
import { OffsetCarousel } from './OffsetCarousel'

const dynamicLoadBatchSize = 3
const dynamicLoadDelayMs = 900
const oversizedSingleTileWidths = [1000]
const oversizedTileWidths = [1000, 1000, 1000, 1000, 1000, 1000]
const rewardIcons = {
  coupon_percentage: NoImageIcon,
  'droplet-dashed': DropletDashedIcon,
  'tags-cash': TagsCashIcon,
}
const getTileLabel = (index, width) => `Tile ${index + 1}, ${width}px wide`
const filterLabels = ['Availability', 'Brand', 'Price', 'Color', 'Rating', 'Delivery']

const useDynamicLoadStoryHandler = (setItems) => {
  const loadingRef = useRef(false)
  const timeoutRef = useRef(null)

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    },
    []
  )

  return (requestedPage, totalPages, shouldLoadMore = false) => {
    setItems((currentItems) => {
      if ((!shouldLoadMore && requestedPage < totalPages - 1) || currentItems.length >= animals.length || loadingRef.current) {
        return currentItems
      }

      loadingRef.current = true
      timeoutRef.current = setTimeout(() => {
        setItems((latestItems) => {
          loadingRef.current = false
          timeoutRef.current = null

          if (latestItems.length >= animals.length) {
            return latestItems
          }

          return animals.slice(0, Math.min(latestItems.length + dynamicLoadBatchSize, animals.length))
        })
      }, dynamicLoadDelayMs)

      return currentItems
    })
  }
}

export default {
  title: 'Components/Carousels/OffsetCarousel',
  component: OffsetCarousel,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.offsetCarousel,
    },
    docs: {
      description: {
        component: 'Fixed content carousel used for overflowing content where each tile is a fixed width, or varies in width. For responsive width content use the Carousel.',
      },
    },
  },
  argTypes: {
    arrowPosition: {
      table: { category: 'Appearance' },
      description: 'One of three options (in, half, and out) that describe the position of the arrow in terms of the carousel viewport container. Defaults to out, i.e. the arrows are positioning outside the container. ',
    },
    children: {
      table: { category: 'Functionality' },
      description: 'The content of the component',
    },
    showDots: {
      table: { category: 'Functionality' },
      description: 'Send true to show dots control. Defaults to false.',
    },
    showArrows: {
      table: { category: 'Functionality' },
      description: 'Send true to show arrows controls. Defaults to true.',
    },
    height: {
      table: { category: 'Functionality' },
      description: 'Send height to prevent the layout shifting. Height prop pass as a number',
    },
    arrowSize: {
      table: { category: 'Appearance' },
      description: 'Arrow controls can either be sm or lg. Default is lg.',
    },
    onArrowClick: {
      table: { category: 'Callback' },
      description: 'Callback function called whenever user navigates via the arrows or swipe. Receives the page number, total loaded pages, and a third boolean argument indicating whether the carousel is requesting more items.',
      action: 'Carousel arrow clicked or swiped.',
    },
    pageWidth: {
      table: { category: 'Functionality' },
      description: 'Use this prop when you want to control the page size of the rotation of the carousel. The carousel page will be the size of the container if no width is specified. This could force the carousel to show one card at a time, for example, if set the width of the card plus the gap between the cards. This should be a number of pixels (do not include units).',
    },
    repeatWidth: {
      table: { category: 'Functionality' },
      description: 'Use this prop when you want to control how much of each page should be repeated on every rotation of the carousel. The carousel will show on the second page the set pixel amount repeated from the first page. ** CANNOT be used with pageWidth. ** Use only one of these props or none. This can be used to ensure that the content on the end of the carousel page can be repeated so no card is obscurred. This should be a number of pixels (do not include units).',
    },
    gap: {
      table: { category: 'Appearance' },
      description: 'The pixel amount of the gap between the tiles.',
    },
    title: {
      table: { category: 'Appearance' },
      description: 'Use the CarouselTitle subcomponent here.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
      action: 'Carousel arrow clicked or swiped.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'To customize the id',
    },
    isTabContent: {
      table: { category: 'Appearance' },
      description: 'To show tab content',
    },
    moveToPage: {
      table: { category: 'Appearance' },
      description: 'Take numbers starting from 0 based on that number the carousel will move to that page.',
    },
    focusable: {
      table: { category: 'ADA' },
      description: "Make Carousel tile focusable or not. By default it's true",
    },
    disablePartiallyVisibleTiles: {
      table: { category: 'Functionality' },
      description: 'Disables focus and pointer interaction for partially visible tiles.',
    },
    allowRightArrowClick: {
      table: { category: 'Appearance' },
      description: 'Callback function called only for the right arrows',
    },
    dynamicLoad: {
      table: { category: 'Functionality' },
      description: 'Keeps the right arrow enabled at the end of the carousel so consumers can dynamically fetch more tiles. Use the onArrowClick page number and total loaded pages, or the third argument, to load more items when users reach the last loaded page.',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'The color variant of the button (chevron), either light or dark.',
    },
    ariaName: {
      table: { category: 'ADA' },
      description: 'The aria-label attribute for the carousel.',
    },
    isArrowDisabled: {
      table: { category: 'Appearance' },
      description: 'Disables the arrow buttons if set to true.',
    },
    enableScroll: {
      table: { category: 'Functionality' },
      description: 'Enables scroll for the offset carousel if set to true.',
    },
  },
  args: {},
}

/* ----------------------- helpers for lazy + resize ----------------------- */

function InView({ rootMargin = '0px', threshold = 0, onChange, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        onChange?.(entry.isIntersecting, entry)
      },
      { root: null, rootMargin, threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin, threshold, onChange])

  return <div
    ref={ref}
  >
    {children}
  </div>
}

function LazyGrowSquare({ targetWidth, color, delayMs = 2000, children }) {
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setExpanded(true), delayMs)
    return () => clearTimeout(t)
  }, [delayMs])
  // Start at 1px width, then grow to targetWidth
  return (
    <Square
      color={color}
      width={expanded ? targetWidth : 1}
    >
      {children}
    </Square>
  )
}

function InViewLazyGrowSquare({ width, color, delayMs = 2000, children }) {
  const [visible, setVisible] = useState(false)
  return (
    <InView
      rootMargin="200px"
      threshold={0.01}
      onChange={(v) => v && setVisible(true)}
    >
      {visible ? (
        <LazyGrowSquare
          targetWidth={width}
          color={color}
          delayMs={delayMs}
        >
          {children}
        </LazyGrowSquare>
      ) : (
        // lightweight placeholder before first intersection
        <Square
          color={color}
          width={1}
        >
          Loading tile
        </Square>
      )}
    </InView>
  )
}

/* ------------------------------ stories ---------------------------------- */

const OffsetCarouselStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {squares.map((width, index) => (
      <Square
        key={index}
        width={width}
        color={rainbow[index]}
      >
        {getTileLabel(index, width)}
      </Square>
    ))}
  </OffsetCarousel>
)

export const Base = OffsetCarouselStory.bind({})

// /*
Base.args = {
  customCSS: '',
  id: 'OffsetCarousel-story1',
  isArrowDisabled: false,
}
// */

/*
Base.args = {
  allowRightArrowClick: false,
  arrowPosition: 'out',
  arrowSize: 'lg',
  // children: [<ie />, <ie />, <ie />, <ie />, <ie />, <ie />],
  customCSS: '',
  focusable: true,
  gap: 12,
  height: null,
  id: 'categoryCardCarouselContent',
  isTabContent: false,
  moveToPage: -1,
  onArrowClick: () => {
    // your onArrowClick handler
  },
  // pageWidth: 958.136,
  repeatWidth: null,
  showArrows: true,
  showDots: true,
  title: null,
}
  */

const MiniNavCarouselStory = (args) => (
  <OffsetCarousel
    focusable={false}
    {...args}
  >
    {animals.map((animal, index) => (
      <Button
        key={index}
        variant="outlined"
        size="sm"
        customCSS="margin: 0;"
      >
        {animal}
      </Button>
    ))}
  </OffsetCarousel>
)

export const MiniNav = MiniNavCarouselStory.bind({})

MiniNav.args = {
  customCSS: '',
  arrowSize: 'sm',
  id: 'OffsetCarousel-story2',
}

const FilterCarouselStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {filterLabels.map((label, index) => (
      <Filter
        key={label}
        title={label}
        dropdownId={`offset-filter-carousel-dropdown-${index}`}
        fillWidth
        customCSS="width: 170px;"
        dropdownWidth="trigger"
      >
        <CheckBox
          label={`${label} option 1`}
        />
        <CheckBox
          label={`${label} option 2`}
        />
        <CheckBox
          label={`${label} option 3`}
        />
      </Filter>
    ))}
  </OffsetCarousel>
)

export const FiltersWithFullyVisibleInteraction = FilterCarouselStory.bind({})

FiltersWithFullyVisibleInteraction.args = {
  id: 'OffsetCarousel-filter-partial-interaction',
  customCSS: 'width: 620px;',
  arrowSize: 'sm',
  disablePartiallyVisibleTiles: true,
  enableScroll: false,
}

const DynamicLoadOffsetCarouselStoryDemo = (args) => {
  const [items, setItems] = useState(animals.slice(0, 6))
  const onClickHandler = useDynamicLoadStoryHandler(setItems)

  return (
    <OffsetCarousel
      {...args}
      dynamicLoad
      onArrowClick={onClickHandler}
    >
      {items.map((item, index) => (
        <Square
          key={`${item}-${index}`}
          color={rainbow[index % rainbow.length]}
          width={150}
        >
          {item}
        </Square>
      ))}
    </OffsetCarousel>
  )
}

const DynamicLoadOffsetCarouselStory = (args) => (
  <DynamicLoadOffsetCarouselStoryDemo
    {...args}
  />
)

export const DynamicLoad = DynamicLoadOffsetCarouselStory.bind({})

DynamicLoad.args = {
  customCSS: '',
  id: 'OffsetCarousel-dynamic-load',
}

const DynamicLoadNoArrowsOffsetCarouselStoryDemo = (args) => {
  const [items, setItems] = useState(animals.slice(0, 6))
  const onClickHandler = useDynamicLoadStoryHandler(setItems)

  return (
    <OffsetCarousel
      {...args}
      dynamicLoad
      showArrows={false}
      onArrowClick={onClickHandler}
      title={
        <CarouselTitle
          text="Dynamic Load Without Arrows"
          align="center"
        />
      }
    >
      {items.map((item, index) => (
        <Square
          key={`${item}-${index}`}
          color={rainbow[index % rainbow.length]}
          width={150}
        >
          {item}
        </Square>
      ))}
    </OffsetCarousel>
  )
}

const DynamicLoadNoArrowsOffsetCarouselStory = (args) => (
  <DynamicLoadNoArrowsOffsetCarouselStoryDemo
    {...args}
  />
)

export const DynamicLoadNoArrows = DynamicLoadNoArrowsOffsetCarouselStory.bind({})

DynamicLoadNoArrows.args = {
  customCSS: '',
  id: 'OffsetCarousel-dynamic-load-no-arrows',
}

const OffsetCarouselTitleStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {squares.map((width, index) => (
      <Square
        key={index}
        width={width}
        color={rainbow[index]}
      >
        {getTileLabel(index, width)}
      </Square>
    ))}
  </OffsetCarousel>
)

export const OffsetTitle = OffsetCarouselTitleStory.bind({})

OffsetTitle.args = {
  customCSS: '',
  id: 'OffsetCarousel-story3',
  title: (
    <CarouselTitle
      text="Offset Carousel Title"
      align="center"
    >
      <Button>
        See more
      </Button>
    </CarouselTitle>
  ),
}

const RewardsCarouselStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {rewards.map((item, index) => {
      const RewardIcon = rewardIcons[item.iconName]

      return (
        <React.Fragment
          key={index}
        >
          <RewardTitle>
            {!item.isIcon ? (
              <div>
                <RewardHeader>
                  15 CHARACTERS
                </RewardHeader>
                <div>
                  36 characters
                </div>
              </div>
            ) : (
              <RewardWrapper>
                <Divider />
                <RewardContainer>
                  <IconWrapper>
                    {RewardIcon ? (
                      <RewardIcon
                        color="color_black"
                        size={24}
                      />
                    ) : null}
                  </IconWrapper>
                  <TextWrapper>
                    <Text>
                      {item.title}
                    </Text>
                    <div>
                      {item.subTitle}
                    </div>
                  </TextWrapper>
                </RewardContainer>
              </RewardWrapper>
            )}
          </RewardTitle>
        </React.Fragment>
      )
    })}
  </OffsetCarousel>
)

export const Rewards = RewardsCarouselStory.bind({})

Rewards.args = {
  customCSS: '',
  id: 'OffsetCarousel-story4',
}

const PageWidthStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {animals.map((item, index) => (
      <Square
        key={index}
        color={rainbow[index]}
        width={150}
      >
        {item}
      </Square>
    ))}
  </OffsetCarousel>
)

export const PageWidth = PageWidthStory.bind({})

PageWidth.args = {
  customCSS: '',
  id: 'OffsetCarousel-story5',
  pageWidth: 162,
}

const RepeatWidthStory = (args) => (
  <OffsetCarousel
    {...args}
    focusable={true}
  >
    {animals.map((item, index) => (
      <Button
        key={index}
        variant="outlined"
        size="sm"
        customCSS="margin: 0;"
      >
        {item}
      </Button>
    ))}
  </OffsetCarousel>
)

export const RepeatWidth = RepeatWidthStory.bind({})

RepeatWidth.args = {
  customCSS: '',
  id: 'OffsetCarousel-story6',
  repeatWidth: 90,
  arrowSize: 'sm',
  focusable: false,
}

const TinyOffsetStory = (args) => (
  <ProductTileWrapper>
    <OffsetCarousel
      {...args}
    >
      {rainbow.map((item, index) => (
        <ColorSwatch
          key={index}
          color={item}
          role="img"
          aria-label={`Color swatch ${index + 1}`}
          title={`Color swatch ${index + 1}`}
        />
      ))}
    </OffsetCarousel>
  </ProductTileWrapper>
)

export const TinyOffset = TinyOffsetStory.bind({})

TinyOffset.args = {
  id: 'OffsetCarousel-story7',
  customCSS: '',
  arrowSize: 'sm',
  arrowPosition: 'half',
  repeatWidth: 60,
}

/* --------------------- NEW: Lazy render + size change --------------------- */

const LazyResizeStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {squares.map((width, index) => (
      <InViewLazyGrowSquare
        key={index}
        width={width}
        color={rainbow[index]}
        delayMs={2000} // change timing here
      >
        {getTileLabel(index, width)}
      </InViewLazyGrowSquare>
    ))}
  </OffsetCarousel>
)

export const LazyResize = LazyResizeStory.bind({})

LazyResize.args = {
  customCSS: 'width: 800px',
  id: 'OffsetCarousel-lazy-resize',
  // You can also set pageWidth/repeatWidth here to test different layouts.
}

const EdgeCaseWideTileStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {oversizedSingleTileWidths.map((width, index) => (
      <Square
        key={index}
        width={width}
        color={rainbow[index % rainbow.length]}
      >
        Single wide tile
      </Square>
    ))}
  </OffsetCarousel>
)

export const EdgeCaseSingleWideTile = EdgeCaseWideTileStory.bind({})

EdgeCaseSingleWideTile.args = {
  customCSS: 'width: 800px',
  id: 'OffsetCarousel-edge-single-wide-tile',
}

const EdgeCaseWideTilesStory = (args) => (
  <OffsetCarousel
    {...args}
  >
    {oversizedTileWidths.map((width, index) => (
      <Square
        key={index}
        width={width}
        color={rainbow[index % rainbow.length]}
      >
        Wide tile
        {' '}
        {index + 1}
      </Square>
    ))}
  </OffsetCarousel>
)

export const EdgeCaseWideTiles = EdgeCaseWideTilesStory.bind({})

EdgeCaseWideTiles.args = {
  customCSS: 'width: 800px',
  id: 'OffsetCarousel-edge-wide-tiles',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.offsetcarousel.id}
/>
