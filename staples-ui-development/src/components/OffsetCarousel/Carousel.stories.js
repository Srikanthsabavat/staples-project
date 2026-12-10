import React, { useEffect, useRef, useState } from 'react'
import { rainbow, Square, animals, imgItems } from '../../doc-components/CarouselStoryComponents'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { ProductTileExample } from '../../doc-components/ProductTileExample'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Card } from '../Card/Card'
import { Container, Column, Row } from '../Grid/Grid'
import { Image } from '../Image/Image'
import { Carousel } from './Carousel'
import { CarouselTitle } from './CarouselTitle'

const dynamicLoadItems = [...animals, 'orca25', 'red panda26', 'eagle27', 'koala28', 'fox29', 'otter30']
const dynamicLoadBatchSize = 3
const dynamicLoadDelayMs = 900
const dynamicLoadTilesPerPage = 5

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
      if ((!shouldLoadMore && requestedPage < totalPages - 1) || currentItems.length >= dynamicLoadItems.length || loadingRef.current) {
        return currentItems
      }

      loadingRef.current = true
      timeoutRef.current = setTimeout(() => {
        setItems((latestItems) => {
          loadingRef.current = false
          timeoutRef.current = null

          if (latestItems.length >= dynamicLoadItems.length) {
            return latestItems
          }

          return dynamicLoadItems.slice(0, Math.min(latestItems.length + dynamicLoadBatchSize, dynamicLoadItems.length))
        })
      }, dynamicLoadDelayMs)

      return currentItems
    })
  }
}

export default {
  title: 'Components/Carousels/Carousel',
  component: Carousel,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.carousel,
    },
    docs: {
      description: {
        component: 'Carousel for responsive width content such as product tiles or images. Please specify the number of tiles per breakpoint.',
      },
    },
  },
  argTypes: {
    title: {
      table: { category: 'Appearance' },
      description: 'Use the CarouselTitle subcomponent here.',
    },
    children: {
      table: { category: 'Functionality' },
      description: 'The array of carousel tiles. These tiles should NOT have fixed width, the carousel will determine the width in order to fit the number of tiles specified. Tiles should NOT have any margin, the gap between the tiles is determined by the gap prop.',
    },
    gap: {
      table: { category: 'Appearance' },
      description: 'Gap in pixels between the tiles.',
    },
    moveToPage: {
      table: { category: 'Appearance' },
      description: 'Take numbers starting from 0 based on that number the carousel will move to that page.',
    },
    onArrowClick: {
      table: { category: 'Callback' },
      description: 'Callback function called whenever user navigates via the arrows or dots. Receives the page number, total loaded pages, and a third boolean argument indicating whether the carousel is requesting more items.',
      action: 'Carousel arrow or dot clicked',
    },
    arrowSize: {
      table: { category: 'Appearance' },
      description: 'Arrow controls can either be sm or lg. Default is lg.',
    },
    arrowPosition: {
      table: { category: 'Appearance' },
      description: 'One of three options (in, half, and out) that describe the position of the arrow in terms of the carousel viewport container. Defaults to out, i.e. the arrows are positioning outside the container. ',
    },
    tileMargin: {
      table: { category: 'Appearance' },
      description: 'Optional margin around each tile to allow for shadow hover effect on tile. Make sure that you reduce the gap amount as the tileMargin will add space between the tiles.',
    },
    numTilesByBreakpoint: {
      table: { category: 'Functionality' },
      description: 'An object that specifies the number of tiles to show per page at each breakpoint. Object should include keys xs, sm, md and lg.',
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
    lazyLoad: {
      table: { category: 'Functionality' },
      description: 'Determines whether the content of the tile should be lazyloaded. This prop should NOT be used together with "dynamicLoad" prop',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    dynamicLoad: {
      table: { category: 'Functionality' },
      description: 'Determines whether the tiles are dynamically fetched. This prop should NOT be used together with "lazyLoad" prop. Use the onArrowClick page number and total loaded pages, or the third argument, to load more items when users reach the last loaded page.',
    },
    isArrowDisabled: {
      table: { category: 'Appearance' },
      description: 'Disables the arrow buttons if set to true.',
    },
    enableScroll: {
      table: { category: 'Functionality' },
      description: 'Enables scroll for the carousel if set to true.',
    },
  },
}

const CarouselStory = (args) => (
  <Container>
    <Row>
      <Column
        id="column1"
      >
        <Carousel
          customCSS="background: white;"
          title={
            <CarouselTitle
              align="center"
              text="Carousel Title"
            />
          }
          {...args}
        >
          {animals.map((text, index) => (
            <Square
              key={index}
              color={rainbow[index]}
            >
              {text}
            </Square>
          ))}
        </Carousel>
      </Column>
    </Row>
  </Container>
)

export const Base = CarouselStory.bind({})

Base.args = {
  id: 'Carousel-story-base',
  showDots: false,
}

const DynamicLoadCarouselStoryDemo = () => {
  const [updateAnimals, setUpdateAnimals] = useState(dynamicLoadItems.slice(0, 10))
  const onClickHandler = useDynamicLoadStoryHandler(setUpdateAnimals)

  return (
    <Container>
      <Row>
        <Column
          id="column1"
        >
          <Carousel
            dynamicLoad
            customCSS="background: white;"
            title={
              <CarouselTitle
                align="center"
                text="Carousel Title"
              />
            }
            onArrowClick={onClickHandler}
            numTilesByBreakpoint={{
              xs: 1,
              sm: 2,
              md: 4,
              lg: dynamicLoadTilesPerPage,
            }}
          >
            {updateAnimals.map((text, index) => (
              <Square
                key={`${text}-${index}`}
                color={rainbow[index % rainbow.length]}
              >
                {text}
              </Square>
            ))}
          </Carousel>
        </Column>
      </Row>
    </Container>
  )
}

const DynamicLoadCarouselStory = (args) => (
  <DynamicLoadCarouselStoryDemo
    {...args}
  />
)

export const DynamicLoadCarousel = DynamicLoadCarouselStory.bind({})

DynamicLoadCarousel.args = {
  id: 'Carousel-story-dynamic-load',
  showDots: true,
}

const DynamicLoadCarouselNoArrowsStoryDemo = () => {
  const [updateAnimals, setUpdateAnimals] = useState(dynamicLoadItems.slice(0, 5))
  const onClickHandler = useDynamicLoadStoryHandler(setUpdateAnimals)

  return (
    <Container>
      <Row>
        <Column
          id="column1"
        >
          <Carousel
            dynamicLoad
            showArrows={false}
            customCSS="background: white;"
            title={
              <CarouselTitle
                align="center"
                text="Dynamic Load Without Arrows"
              />
            }
            onArrowClick={onClickHandler}
            numTilesByBreakpoint={{
              xs: 1,
              sm: 2,
              md: 4,
              lg: dynamicLoadTilesPerPage,
            }}
          >
            {updateAnimals.map((text, index) => (
              <Square
                key={`${text}-${index}`}
                color={rainbow[index % rainbow.length]}
              >
                {text}
              </Square>
            ))}
          </Carousel>
        </Column>
      </Row>
    </Container>
  )
}

const DynamicLoadCarouselNoArrowsStory = (args) => (
  <DynamicLoadCarouselNoArrowsStoryDemo
    {...args}
  />
)

export const DynamicLoadCarouselNoArrows = DynamicLoadCarouselNoArrowsStory.bind({})

DynamicLoadCarouselNoArrows.args = {
  id: 'Carousel-story-dynamic-load-no-arrows',
  showDots: true,
}

export const ProductTile = () => (
  <Carousel
    title={
      <CarouselTitle
        align="center"
        text="Product Tile Carousel"
      />
    }
    tileMargin={6}
    gap={0}
    arrowPosition="out"
    arrowSize="sm"
    id="Carousel-story-PT"
  >
    {imgItems.map((item, index) => (
      <ProductTileExample
        key={index}
        id={`PT-example-${index}`}
        url={item.url}
        alt={item.alt}
      />
    ))}
  </Carousel>
)

export const ImageCarousel = () => (
  <Carousel
    id="Carousel-story-Image"
    gap={6}
    arrowPosition="half"
    numTilesByBreakpoint={{ xs: 2, sm: 2, md: 3, lg: 3 }}
  >
    {imgItems.map((item, index) => (
      <Image
        key={index}
        src={item.url}
        altText={item.alt}
      />
    ))}
  </Carousel>
)

export const GridCarousel = () => (
  <Container>
    <Row
      columns={12}
    >
      <Column
        spanXS={12}
        spanSM={12}
        spanMD={6}
        spanLG={4}
      >
        <Card>
          <Row
            columns={12}
          >
            <Column
              spanXS={6}
              spanSM={6}
              spanMD={6}
              spanLG={6}
            >
              Content 1
            </Column>
            <Column
              spanXS={6}
              spanSM={6}
              spanMD={6}
              spanLG={6}
            >
              Content 2
            </Column>
            <Column>
              <Carousel
                id="Carousel-story-grid"
                gap={6}
                arrowPosition="in"
                arrowSize="sm"
                numTilesByBreakpoint={{ xs: 1, sm: 1, md: 1, lg: 1 }}
              >
                {imgItems.map((item, index) => (
                  <Image
                    key={index}
                    src={item.url}
                    altText={item.alt}
                  />
                ))}
              </Carousel>
            </Column>
          </Row>
        </Card>
      </Column>
    </Row>
  </Container>
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.carousel.id}
/>
