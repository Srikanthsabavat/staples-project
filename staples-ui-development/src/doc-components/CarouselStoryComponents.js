import styled from 'styled-components'
import { tokens } from '../styles/tokens'

export const CarouselSlideCard = styled.div`
  display: flex;
  height: 100%;
  position: relative;
  flex-direction: column;
  border: 2px solid ${tokens.color_gray_200};
  height: 200px;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  background: white;
`

export const ColorSwatch = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${(props) => tokens[props.color]};
`

export const Square = styled.div`
  background: ${(props) => tokens[props.color]};
  height: 200px;
  ${(props) => (props.width ? `width: ${props.width}px;` : '')}
  margin: 0;
  font-size: 1.75em;
  text-align: center;
  padding: 20px;
  word-break: break-all;
`

export const CardTitle = styled.h5`
  margin: 15px 0 10px;
  font-size: 20px;
  text-transform: capitalize;
`

export const CardText = styled.p`
  margin-top: 0;
  margin-bottom: 1rem;
`

export const CardButton = styled.div`
  margin: 0 0 10px;
  display: inline-flex;
`
export const CarouselTrackItem = styled.div`
  &:focus-visible {
    outline: none;
    border: 1px dashed #000;
  }
`

// Rewards styling

export const RewardTitle = styled.div`
  padding: 11px 8px;
  width: 370px;
`
export const RewardHeader = styled.div`
  font-size: 28px;
  margin-bottom: -7px;
`
export const RewardContainer = styled.div`
  display: flex;
  align-items: center;
`

export const IconWrapper = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 33px;
  padding: 15px 16px;
  background-color: ${tokens.brand_rewards};
  display: inline-block;
`

export const TextWrapper = styled.div`
  padding-left: 10px;
`
export const Text = styled.div`
  font-weight: bold;
`
export const RewardWrapper = styled.div`
  display: flex;
  align-items: center;
`
export const Divider = styled.div`
  border-right: 1px solid ${tokens.ink_light_gray};
  height: 56px;
  margin: 11px 14px;
`

// Example Data

export const rainbow = [
  'color_pink_300',
  'color_orange_400',
  'color_yellow_400',
  'color_green_400',
  'brand_staples_blue',
  'color_navy_400',
  'color_pink_300',
  'color_orange_400',
  'color_yellow_400',
  'color_green_400',
  'brand_staples_blue',
  'color_navy_400',
  'color_pink_300',
  'color_orange_400',
  'color_yellow_400',
  'color_green_400',
  'brand_staples_blue',
  'color_navy_400',
  'color_pink_300',
  'color_orange_400',
  'color_yellow_400',
  'color_green_400',
  'brand_staples_blue',
  'color_navy_400',
]
export const squares = [
  120, 300, 230, 170, 220, 320, 120, 300, 230, 170, 220, 320,
]

export const animals = [
  'leopard1',
  'giraffe2',
  'tiger3',
  'elephant4',
  'wolf5',
  'mouse6',
  'narwhal7',
  'capybara8',
  'squirrel9',
  'hummingbird10',
  'hippo11',
  'lion12',
  'leopard13',
  'giraffe14',
  'tiger15',
  'elephant16',
  'wolf17',
  'mouse18',
  'narwhal19',
  'capybara20',
  'squirrel21',
  'hummingbird22',
  'hippo23',
  'lion24',
]
export const rewards = [
  {
    id: 1,
    isIcon: false,
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'On every purchase',
  },
  {
    id: 2,
    isIcon: true,
    iconName: 'coupon_percentage',
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'This is 56 characters lorem ipsum dolor sit amet, conset',
  },
  {
    id: 3,
    isIcon: true,
    iconName: 'droplet-dashed',
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'On every purchase',
  },
  {
    id: 4,
    isIcon: true,
    iconName: 'tags-cash',
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'This is 56 characters lorem ipsum dolor sit amet, conset',
  },
  {
    id: 5,
    isIcon: true,
    iconName: 'tags-cash',
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'On every purchase',
  },
  {
    id: 6,
    isIcon: true,
    iconName: 'tags-cash',
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'On every purchase',
  },
  {
    id: 7,
    isIcon: true,
    iconName: 'tags-cash',
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'On every purchase',
  },
  {
    id: 8,
    isIcon: true,
    iconName: 'tags-cash',
    title: 'THIS IS 30 CHARACTERS LOREM UX',
    subTitle: 'On every purchase',
  },
]

export const imgItems = [
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner2_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner3_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner2_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner3_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner2_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner3_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner1_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner2_240x240.jpg',
    alt: 'image',
  },
  {
    url: '//assets.staples-static.com/sbd/cre/products/home-banners/20190303/promo_testassets/images/testbanner3_240x240.jpg',
    alt: 'image',
  },
]
