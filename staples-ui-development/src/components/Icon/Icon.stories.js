import React from 'react'
import styled from 'styled-components'
import { IconCatalog } from '../../doc-components/IconCatalog'
import AccountIcon from '../../icons/account'
import DeliveryTruckIcon from '../../icons/delivery-truck'
import NumberIcon from '../../icons/number'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { Icon } from './Icon'

export default {
  title: 'Components/Icons/Icon',
  component: Icon,
  tags: ['autodocs', 'deprecated', 'a11y-reviewed'],
  args: {
    size: 40,
    block: true,
    color: 'brand',
    children: 0,
  },
  argTypes: {
    block: {
      table: { category: 'Markup' },
      description: 'Sets the css display value to either block or inline-block.',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'For numeric icons, import NumberIcon and pass the value as children. Legacy Icon also accepts children when name is number.',
    },
    color: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Sets the color of the component. Use brand for theme-aware brand coloring.',
    },
    name: {
      control: false,
      table: { category: 'Deprecated' },
      description: 'Deprecated compatibility prop. Import the direct module instead; the recommended example does not use name.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Sets the size of the component.',
    },
    disabled: {
      table: { category: 'Appearance' },
      description: '25% opacity when disabled prop set as true, default is false.',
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
    title: {
      table: { category: 'Accessibility' },
      description: 'Provides an accessible label and role="img" for non-decorative icons.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.icon,
    },
    docs: {
      description: {
        component: `> **Deprecated:** This registry-backed component loads every icon. Import the individual icon module instead, such as \`import AccountIcon from 'staples-ui/dist/icons/account'\`.

The examples and catalog below use direct icon modules. Configure size, color, animation, and accessibility on the imported component. Use color="brand" for theme-aware brand coloring. For state changes, render the matching direct components in the existing condition. Import NumberIcon for numeric content, or StackIcons for custom layers.

The legacy Icon export and name prop remain available for existing applications. They cannot be removed until a separately planned breaking release.

The Storybook Individual Icon Import Migration page provides copyable examples and a searchable catalog for manual migrations.`,
      },
    },
  },
}

const ListContainer = styled.div`
  display: flex;
  flex-flow: row wrap;
  list-style: none;
  align-items: baseline;
  justify-content: ${(props) => (props.justify ? props.justify : 'start')};
  min-height: ${(props) => props.min}px;
  > div {
    margin-right: 24px;
  }
  > ul {
    columns: 4;
    gap: 50px;
  }
`
const Center = styled.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 5px;
`
const Item = styled.span`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
`

const IconStory = (args) => (
  <AccountIcon
    {...args}
  />
)

const AverageRatingCircleIconStory = () => (
  <Center>
    <NumberIcon
      size="40"
      color="color_blue_500"
    >
      4.5
    </NumberIcon>
  </Center>
)

export const Base = IconStory.bind({})
Base.storyName = 'Direct icon (recommended)'

export const AllIcons = () => <IconCatalog />

export const AnimatedIcons = () => {
  return (
    <>
      <p>
        Animations include the following types: spin, pulse, shake and bounce.
      </p>
      <ListContainer>
        <Item>
          <DeliveryTruckIcon
            animation="spin"
          />
          <span>
            spin
          </span>
        </Item>
        <Item>
          <DeliveryTruckIcon
            animation="pulse"
          />
          <span>
            pulse
          </span>
        </Item>
        <Item>
          <DeliveryTruckIcon
            animation="shake"
          />
          <span>
            shake
          </span>
        </Item>
        <Item>
          <DeliveryTruckIcon
            animation="bounce"
          />
          <span>
            bounce
          </span>
        </Item>
      </ListContainer>
    </>
  )
}

export const AverageRatingCircleIcon = AverageRatingCircleIconStory.bind({})
