import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { RadialThermometer } from './RadialThermometer'

export default {
  title: 'Components/Display/RadialThermometer',
  component: RadialThermometer,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.radialThermometer,
    },
  },
  argTypes: {
    size: {
      table: { category: 'Appearance' },
      description: 'Sets the size of the component.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    color: {
      table: { category: 'Appearance' },
      description: 'Sets the color of the component.',
    },
    variant: {
      table: { category: 'Behavior' },
      description: 'Sets text inside the component.',
    },
    amount: {
      table: { category: 'Behavior' },
      description: 'Sets the value for the component based off the variant.',
    },
    total: {
      table: { category: 'Behavior' },
      description: 'Sets the total value of the component. Used only with the variant "dollar".',
    },
    subtext: {
      table: { category: 'Behavior' },
      description: 'Sets the text for the component. Used only with the variant "dollar".',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'What the screen reader should read to the user when label is not there.',
    },
    label: {
      table: { category: 'Appearance' },
      description: 'Optional label that will appear on top of the component.',
    },
  },
}

const RadialThermometerStory = (args) => (
  <RadialThermometer
    amount={24}
    total={100}
    {...args}
  />
)

// Bind allows Controls to work
export const Base = RadialThermometerStory.bind({
  size: 'lg',
  variant: 'percent',
  ariaLabel: 'Your profile is 24% complete',
  color: 'brand',
})

const RadialThermometerAriaLabelStory = (args) => (
  <RadialThermometer
    amount={24}
    total={100}
    role="region"
    tabIndex={0}
    ariaLabel="Your profile is 24% complete!"
    {...args}
  />
)
export const RadialThermometerWithAriaLabel = RadialThermometerAriaLabelStory.bind({
  size: 'lg',
  variant: 'percent',
  ariaLabel: 'Your profile is 24% complete',
  color: 'brand',
})
export const ChangeNotes = () => <ComponentChangeNotes
  id={components.radialthermometer.id}
/>
