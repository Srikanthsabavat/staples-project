import { cleanup, render } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { ThumbNailCarousel } from './ThumbNailCarousel'

describe('ThumbNailCarousel', () => {

  afterEach(() => {
    cleanup()
  })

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
  ]


  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <ThumbNailCarousel
        thumbnails= {imgItems}
        title= 'Customer Photos'
        dots= {true}
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: ThumbNailCarousel', async () => {
    const { container } = render(
      <ThumbNailCarousel
        thumbnails={imgItems}
        title="Customer Photos"
        dots={true}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })
})
