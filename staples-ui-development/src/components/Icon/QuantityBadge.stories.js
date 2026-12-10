import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import CartIcon from '../../icons/cart'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { QuantityBadge } from './QuantityBadge'

export default {
  title: 'Components/Icons/QuantityBadge',
  component: QuantityBadge,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  args: {
    icon: <CartIcon
      color="color_red_600"
      size={24}
    />,
    size: 'md',
    color: 'color_red_600',
    customCSS: '',
  },
  argTypes: {
    color: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Sets the color of the component.',
    },
    iconColor: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Deprecated legacy icon color. Set color on the rendered icon instead.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Sets the badge size. Configure size on the rendered icon separately.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'Sets the number within the component.',
    },
    name: {
      table: { category: 'Appearance' },
      description: 'Deprecated legacy icon name, used only when icon is not provided.',
    },
    icon: {
      control: false,
      table: { category: 'Appearance' },
      description: 'Rendered direct icon element to display. Takes precedence over legacy icon props.',
    },
    ariaLabel: {
      table: { category: 'Appearance' },
      description: 'Sets the aria-label of the icon.',
    },
    animation: {
      control: {
        type: 'radio',
        options: [null, 'spin', 'pulse', 'shake', 'bounce'],
      },
      table: { category: 'Appearance' },
      description: 'Deprecated legacy icon animation. Set animation on the rendered icon instead.',
    },
    stopAnimation: {
      table: { category: 'Appearance' },
      description: 'Deprecated legacy animation control. Set stopAnimation on the rendered icon instead.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.quantityBadge,
    },
  },
}

const QuantityBadgeStory = (args) => <QuantityBadge
  {...args}
/>

export const Base = QuantityBadgeStory.bind({})

const AnimationQuantityBadgeStory = (args) => (
  <>
    <p>
      Add an animation to the icon, without affecting the badge. You can toggle the animation with the stopAnimation prop.
    </p>
    <QuantityBadge
      {...args}
      icon={<CartIcon
        animation="spin"
        color="color_red_600"
        size={args.size === 'md' ? 24 : 20}
        stopAnimation={args.stopAnimation}
      />}
    />
  </>
)

export const Animation = AnimationQuantityBadgeStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.quantitybadge.id}
/>
