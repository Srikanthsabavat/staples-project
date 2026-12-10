import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { HeroCarousel } from './HeroCarousel'

describe('HeroCarousel', () => {
  afterEach(() => {
    cleanup()
  })
  const imgItems = [
    {
      url: '',
      alt: '',
      ariaLabel: 'oneImage',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
    {
      url: '',
      alt: '',
    },
  ]
  const component = renderer.create(
    <HeroCarousel>
      {imgItems.map((item, i) => (
        <img
          src={item.url}
          alt={item.alt}
          key={`${i}-img`}
        />
      ))}
    </HeroCarousel>
  )
  it('renders as expected, matching snapshot', () => {
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: HeroCarousel', async () => {
    const { container } = render(
      <HeroCarousel>
        {accessibleImgItems.map((item, i) => (
          <img
            src={item.url}
            alt={item.alt}
            aria-label={item.ariaLabel}
            key={`${i}-img`}
          />
        ))}
      </HeroCarousel>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('OnPlay Button triggered', () => {
    render(
      <HeroCarousel>
        {imgItems.map((item, i) => (
          <img
            src={item.url}
            alt={item.alt}
            key={`${i}-img`}
          />
        ))}
      </HeroCarousel>
    )
    const playButton = screen.getByLabelText('Play slide animation, Button')
    fireEvent.click(playButton)
    fireEvent.keyDown(playButton, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(playButton, { key: 'Tab', keyCode: 9 })
    expect(
      screen.getByLabelText('Play slide animation, Button')
    ).toBeInTheDocument()
  })

  it('Move right button triggered', () => {
    render(
      <HeroCarousel>
        {imgItems.map((item, i) => (
          <img
            src={item.url}
            alt={item.alt}
            key={`${i}-img`}
          />
        ))}
      </HeroCarousel>
    )
    const moveRightButton = screen.getByLabelText('Next button')
    fireEvent.click(moveRightButton)
    expect(
      screen.getByLabelText('Play slide animation, Button')
    ).toBeInTheDocument()
  })

  it('Move left button triggered', () => {
    render(
      <HeroCarousel>
        {imgItems.map((item, i) => (
          <img
            src={item.url}
            alt={item.alt}
            key={`${i}-img`}
          />
        ))}
      </HeroCarousel>
    )
    const moveLeftButton = screen.getByLabelText('Previous button')
    fireEvent.click(moveLeftButton)
    expect(
      screen.getByLabelText('Play slide animation, Button')
    ).toBeInTheDocument()
  })

  it('Dot button clicked', () => {
    render(
      <HeroCarousel>
        {imgItems.map((item, i) => (
          <img
            src={item.url}
            alt={item.alt}
            key={`${i}-img`}
          />
        ))}
      </HeroCarousel>
    )
    const dotButton = screen.getByLabelText('Slide 1 of 10, button')
    fireEvent.click(dotButton)
    fireEvent.keyDown(dotButton, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(dotButton, { key: 'Tab', keyCode: 9 })
    expect(
      screen.getByLabelText('Play slide animation, Button')
    ).toBeInTheDocument()
  })

  it('On Blur function triggered', () => {
    render(
      <HeroCarousel>
        {imgItems.map((item, i) => (
          <img
            src={item.url}
            alt={item.alt}
            key={`${i}-img`}
            aria-label={item.ariaLabel}
          />
        ))}
      </HeroCarousel>
    )
    const groupRole = screen.getByRole('group', { name: 'oneImage' })
    fireEvent.blur(groupRole)
    fireEvent.mouseOver(groupRole)
    fireEvent.mouseLeave(groupRole)
    fireEvent.keyDown(groupRole, { key: 'Escape', keyCode: 27 })
    fireEvent.keyDown(groupRole, { key: 'Enter', keyCode: 13 })
    fireEvent.keyDown(groupRole, { key: 'LeftArrow', keyCode: 37 })
    fireEvent.keyDown(groupRole, { key: 'RightArrow', keyCode: 39 })
    expect(
      screen.getByLabelText('Pause slide animation, Button')
    ).toBeInTheDocument()
  })
})

const accessibleImgItems = [
  {
    url: 'hero-1.jpg',
    alt: 'Hero slide 1',
    ariaLabel: 'Hero slide 1',
  },
  {
    url: 'hero-2.jpg',
    alt: 'Hero slide 2',
    ariaLabel: 'Hero slide 2',
  },
]
