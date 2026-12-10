import React from 'react'
import styled from 'styled-components'
import InkDropsIcon from '../../icons/ink-drops'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { CircleIcon } from './CircleIcon'
import { loyaltyIcons } from './CircleIcon.styles'

export default {
  title: 'Components/Icons/CircleIcon',
  component: CircleIcon,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  args: {
    icon: InkDropsIcon,
    color: 'color_red_600',
    iconColor: 'color_white',
    size: 50,
  },
  argTypes: {
    color: {
      table: { category: 'Appearance' },
      description: 'The color of the circle. Use <kbd>color_t_white_900</kbd> to get the outline in the smae color as the icon.',
      control: {
        type: 'select',
        options: [...colorNames],
      },
    },
    iconColor: {
      table: { category: 'Appearance' },
      description: 'The color of the icon.',
      control: {
        type: 'select',
        options: [...colorNames],
      },
    },
    size: {
      table: { category: 'Appearance' },
      description: 'The pixel size of the icon. The circle will be sized as 2X greater than the icon size.',
    },
    name: {
      table: { category: 'Appearance' },
      description: 'Deprecated legacy icon name, used only when icon is not provided.',
    },
    icon: {
      control: false,
      table: { category: 'Appearance' },
      description: 'Direct icon component to render. Takes precedence over name.',
    },
    invert: {
      table: { category: 'Functionality' },
      description: 'Send this boolean to swap the icon and circle colors.',
    },
    shadow: {
      table: { category: 'Appearance' },
      description: 'Send this boolean to get a shadow around the circle.',
    },
    hover: {
      table: { category: 'Functionality' },
      description: 'If true, hovering the icon will swap the icon and circle colors.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    animation: {
      control: {
        type: 'radio',
        options: [null, 'spin', 'pulse', 'shake', 'bounce'],
      },
      table: { category: 'Appearance' },
      description: 'Sets the infinite animation of the icon. Defaults to null. Four possible values: spin, pulse, shake, bounce.',
    },
    stopAnimation: {
      table: { category: 'Appearance' },
      description: 'Stops the animation of the icon. Defaults to false.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.circleIcon,
    },
    docs: {
      description: {
        component: 'Places an icon inside a colored circle. Prefer icon={CartIcon} with a direct icon component; name remains a deprecated fallback. CircleIcon controls icon size, color, hover, inversion, and animation.',
      },
    },
  },
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  flex-flow: wrap;
`
const CircleExample = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 12px;
  justify-content: center;
  align-items: center;
`

const EXAMPLE_SIZE = 50

const CircleIconStory = (args) => <CircleIcon
  {...args}
/>

export const Base = CircleIconStory.bind({})

const CircleIconExamplesDemo = () => {
  const examples = [
    { icon: 'saved-printer-white', color: 'color_green_600', iconColor: 'color_white' },
    { icon: 'added-printer', color: 'color_t_white_900', iconColor: 'color_black' },
    { icon: 'added-printer', color: 'color_white', iconColor: 'color_black', shadow: 'true' },
  ]
  return (
    <>
      <p>
        Some circle icons are special and have embedded colors.
      </p>
      <Container>
        {examples.map((circle, index) => (
          <CircleExample
            key={`${index}circle`}
          >
            <CircleIcon
              name={circle.icon}
              color={circle.color}
              iconColor={circle.iconColor}
              size={EXAMPLE_SIZE}
              shadow={circle.shadow || false}
            />
          </CircleExample>
        ))}
      </Container>
    </>
  )
}

const CircleIconExamples = (args) => (
  <CircleIconExamplesDemo
    {...args}
  />
)

export const CircleIconExamplesStory = CircleIconExamples.bind({})

const BrandedCircleIconsDemo = () => {
  const brandColors = ['brand', 'brand_primary', 'color_icon_brand']

  return (
    <>
      <p>
        Use the Theme toolbar to verify that each brand color changes between Staples and Southwest.
      </p>
      <Container>
        {brandColors.map((color) => (
          <CircleExample
            key={`circle-${color}`}
          >
            <CircleIcon
              color={color}
              iconColor="color_white"
              name="location-outline"
              size={EXAMPLE_SIZE}
            />
            <span>
              Circle:
              {' '}
              {color}
            </span>
          </CircleExample>
        ))}
        {brandColors.map((iconColor) => (
          <CircleExample
            key={`icon-${iconColor}`}
          >
            <CircleIcon
              color="color_white"
              iconColor={iconColor}
              name="location-outline"
              shadow
              size={EXAMPLE_SIZE}
            />
            <span>
              Icon:
              {' '}
              {iconColor}
            </span>
          </CircleExample>
        ))}
      </Container>
    </>
  )
}

const BrandedCircleIcons = (args) => (
  <BrandedCircleIconsDemo
    {...args}
  />
)

export const BrandedCircleIconsStory = BrandedCircleIcons.bind({})

const HoverCircleIconExampleDemo = () => (
  <>
    <p>
      Use the
      {' '}
      <kbd>
        hover
      </kbd>
      {' '}
      prop to show inverted icon colors on hover.
    </p>
    <Container>
      <CircleExample>
        <CircleIcon
          hover
          color="color_white"
          iconColor="brand_staples_blue"
          name="calendar"
          size={EXAMPLE_SIZE}
        />
      </CircleExample>
      <CircleExample>
        <CircleIcon
          hover
          color="color_black"
          iconColor="color_green_600"
          name="location-outline"
          size={EXAMPLE_SIZE}
        />
      </CircleExample>
    </Container>
  </>
)

const HoverCircleIconExample = (args) => (
  <HoverCircleIconExampleDemo
    {...args}
  />
)

export const HoverCircleIconExampleStory = HoverCircleIconExample.bind({})

const TransparentCircleIconExampleDemo = () => (
  <>
    <p>
      Use the color
      {' '}
      <kbd>
        color_t_white_900
      </kbd>
      {' '}
      (not white) to see the icon with a white background and border that is the same color as the icon.
    </p>
    <Container>
      <CircleExample>
        <CircleIcon
          hover
          color="color_t_white_900"
          iconColor="color_red_600"
          name="facilities-maintenance"
          size={EXAMPLE_SIZE}
        />
      </CircleExample>
      <CircleExample>
        <CircleIcon
          hover
          color="color_t_white_900"
          iconColor="color_red_600"
          name="location-outline"
          size={EXAMPLE_SIZE}
        />
      </CircleExample>
      <CircleExample>
        <CircleIcon
          hover
          color="color_t_white_900"
          iconColor="color_red_600"
          name="calendar"
          size={EXAMPLE_SIZE}
        />
      </CircleExample>
    </Container>
  </>
)

const TransparentCircleIconExample = (args) => (
  <TransparentCircleIconExampleDemo
    {...args}
  />
)

export const TransparentCircleIconExampleStory = TransparentCircleIconExample.bind({})

const LoyaltyExampleDemo = () => (
  <>
    <p>
      Loyalty icons appear larger inside their circles by design.
    </p>
    <Container>
      {loyaltyIcons.map((icon, index) => (
        <CircleExample
          key={index}
        >
          <CircleIcon
            color="brand_easy_rewards"
            iconColor="color_white"
            name={icon}
            size={EXAMPLE_SIZE * 2}
          />
        </CircleExample>
      ))}
    </Container>
  </>
)

const LoyaltyExample = (args) => (
  <LoyaltyExampleDemo
    {...args}
  />
)

export const LoyaltyExampleStory = LoyaltyExample.bind({})

const AnimatedCircleIconExampleDemo = () => (
  <>
    <p>
      Use the
      {' '}
      <kbd>
        animation
      </kbd>
      {' '}
      prop to animate the icon.
    </p>
    <Container>
      <CircleExample>
        <CircleIcon
          animation="spin"
          color="color_red_600"
          iconColor="color_white"
          name="calendar"
          size={EXAMPLE_SIZE}
        />
      </CircleExample>
      <CircleExample>
        <CircleIcon
          animation="pulse"
          color="color_red_600"
          iconColor="color_white"
          name="location-outline"
          size={EXAMPLE_SIZE}
        />
      </CircleExample>
    </Container>
  </>
)

const AnimatedCircleIconExample = (args) => (
  <AnimatedCircleIconExampleDemo
    {...args}
  />
)

export const AnimatedCircleIconExampleStory = AnimatedCircleIconExample.bind({})
