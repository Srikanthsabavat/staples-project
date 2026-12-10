import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Carousel } from './Carousel'
import { CarouselSlideCard } from './Carousel.styles'

const items = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 },
  { id: 7 },
  { id: 8 },
  { id: 9 },
  { id: 10 },
]

describe('Carousel', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Carousel>
        {items.map((item, index) => (
          <CarouselSlideCard key={index}>{index + 1}</CarouselSlideCard>
        ))}
      </Carousel>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Carousel', async () => {
    const { container } = render(
      <Carousel>
        {items.map((item, index) => (
          <CarouselSlideCard key={item.id}>{index + 1}</CarouselSlideCard>
        ))}
      </Carousel>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

})
