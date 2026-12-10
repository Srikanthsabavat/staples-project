import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { DropletHighlight } from './DropletHighlight'
import { dropletColors } from './inkColor'

export default {
  title: 'Components/Icons/DropletHighlight',
  component: DropletHighlight,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.dropletHighlight,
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
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component that is applied to the Droplet highlight container',
    },
    yieldType: {
      table: { category: 'Appearance' },
      description: 'Use this prop to indicate the yield type.',
    },
    pages: {
      table: { category: 'Appearance' },
      description: 'Use this props to indicate the approximate number of pages the ink cartridge yields.',
    },
    direction: {
      table: { category: 'Appearance' },
      description: 'Sets the direction of additional information to be displayed vertically or horizontally.',
    },
  },
}

const DropletHighlightStory = (args) => <DropletHighlight
  {...args}
/>

export const Base = DropletHighlightStory.bind({})

Base.args = {}

export const VerticalDropletHighlight = () => (
  <DropletHighlight
    color="photo value pack"
    num={1}
    yieldType="Standard yield"
    size="md"
    direction="vertical"
    pages="1,000 pages"
  />
)
export const HorizontalDropletHighlight = () => (
  <DropletHighlight
    color="light yellow"
    num={1}
    yieldType="Standard yield"
    size="md"
    direction="horizontal"
    pages="1,000 pages"
  />
)
export const ChangeNotes = () => <ComponentChangeNotes
  id={components.droplethighlight.id}
/>
