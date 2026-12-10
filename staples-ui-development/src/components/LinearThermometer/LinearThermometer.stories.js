import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { LinearThermometer } from './LinearThermometer'
import { LinearThermometerDocs } from './LinearThermometer.docs'

export default {
  title: 'Components/Display/LinearThermometer',
  component: LinearThermometer,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    // describing of each control field
    amount: {
      table: { category: 'Appearance' },
      description: 'The amount of progress. For dollar, send the amount spent. For percent send a number between 0 - 100.',
    },
    total: {
      table: { category: 'Appearance' },
      description: 'The total that the amount is out of. For percent this will be 100, for dollar amount send the total dollar that is needed to complete.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'The height of the line and the text size. Use sm or lg. Does not affect the width.',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'What the screen reader should read to the user when label is not there.',
    },
    color: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Sets the color of filled part the component. Please put color name like color_gray_100',
    },
    backgroundColor: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Sets the color unfilled part of the component. Please put color name like color_gray_100',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    className: {
      table: { category: 'DEPRECATED' },
      description: 'Please use customCSS.',
    },
    children: {
      table: { disable: true },
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.linearThermometer,
    },
    docs: {
      description: {
        component: LinearThermometerDocs,
      },
    },
  },
  customCSS: {
    table: { category: 'Markup' },
    description: 'To customize the css properties',
  },
}

/** constants */
const label = 'Linear Thermometer'
const beginText = '0'
const endText = '99'
const startCapText = '$0'
const endCapText = '$100'
const ariaLabel = '$25 to get to $100 and earn a $10 reward'

const LinearThermometerStory = (args) => (
  <LinearThermometer
    amount={24}
    total={100}
    {...args}
  >
    <LinearThermometer.MainLabel />
  </LinearThermometer>
)

// Bind allows Controls to work
export const Base = LinearThermometerStory.bind({})

const LinearThermometerLabelStory = (args) => (
  <LinearThermometer
    amount={24}
    total={100}
    {...args}
  >
    <LinearThermometer.StartLabel>
      {label}
    </LinearThermometer.StartLabel>
    <LinearThermometer.MainLabel
      startLinearCapLabel={startCapText}
    >
      <LinearThermometer.LinearCapLabel>
        {endCapText}
      </LinearThermometer.LinearCapLabel>
    </LinearThermometer.MainLabel>
    <LinearThermometer.EndLabel>
      <div>
        {beginText}
      </div>
      <div>
        {endText}
      </div>
    </LinearThermometer.EndLabel>
  </LinearThermometer>
)

export const LinearThermometerWithLabels = LinearThermometerLabelStory.bind({})

const LinearThermometerAriaLabelStory = (args) => (
  <LinearThermometer
    amount={24}
    total={100}
    ariaLabel={ariaLabel}
    {...args}
  >
    <LinearThermometer.StartLabel>
      {label}
    </LinearThermometer.StartLabel>
    <LinearThermometer.MainLabel
      startLinearCapLabel={startCapText}
    >
      <LinearThermometer.LinearCapLabel>
        {endCapText}
      </LinearThermometer.LinearCapLabel>
    </LinearThermometer.MainLabel>
    <LinearThermometer.EndLabel>
      <div>
        {beginText}
      </div>
      <div>
        {endText}
      </div>
    </LinearThermometer.EndLabel>
  </LinearThermometer>
)
export const LinearThermometerWithAriaLabel = LinearThermometerAriaLabelStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.linearthermometer.id}
/>
