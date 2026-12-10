import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Droplet } from './Droplet'
import { dropletColors } from './inkColor'

export default {
  title: 'Components/Icons/Droplet',
  component: Droplet,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.droplet,
    },
  },
  argTypes: {
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Accessible name for the droplet and badge. When empty, the icon is decorative and the badge number remains text.',
    },
    number: {
      table: { category: 'Appearance' },
      description: 'Adds number inside component.',
    },
    color: {
      control: {
        type: 'select',
        options: [...dropletColors],
      },
      table: { category: 'Appearance' },
      description: 'Sets the color of the component.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Sets the size of the component.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component that is applied to the Droplet container',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
}

const DropletStory = (args) => <Droplet
  {...args}
/>

export const Base = DropletStory.bind({})

Base.args = {}

export const WithAllProps = () => (
  <Droplet
    size={35}
    ariaLabel="Testing with aria label"
    number={3}
    color="tricolor"
  />
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.droplet.id}
/>
