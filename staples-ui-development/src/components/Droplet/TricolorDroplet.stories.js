import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { TricolorDroplet } from './TricolorDroplet'

export default {
  title: 'Components/Icons/TricolorDroplet',
  component: TricolorDroplet,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Accessible name for the droplet. When empty, the SVG is decorative and hidden from screen readers.',
    },
    badge: {
      table: { category: 'Appearance' },
      description: 'Adds a round hole to the droplet.',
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
      description: 'The unique id for the component that is applied to the Tricolor container',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.tricolorDroplet,
    },
  },
}

const DropletStory = (args) => <TricolorDroplet
  {...args}
/>

export const Base = DropletStory.bind({})

Base.args = {
  size: 32,
  badge: false,
}

export const TricolorDropletWithBadge = () => <TricolorDroplet
  badge
/>
export const TricolorDropletWithSize = () => <TricolorDroplet
  size={50}
/>
export const TricolorDropletWithAriaLabel = () => <TricolorDroplet
  ariaLabel="Testing aria label"
/>
export const TricolorDropletWithAllProps = () => (
  <TricolorDroplet
    badge
    size={40}
    ariaLabel="Testing aria label"
  />
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.tricolordroplet.id}
/>
