import React from 'react'
import thumb1 from '../../assets/thumb1.jpeg'
import thumb2 from '../../assets/thumb2.jpeg'
import thumb3 from '../../assets/thumb3.jpeg'
import thumb4 from '../../assets/thumb4.jpeg'
import thumb5 from '../../assets/thumb5.jpeg'
import thumb6 from '../../assets/thumb6.jpeg'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Thumbnails } from './Thumbnails'

export default {
  title: 'Components/Display/Thumbnails',
  component: Thumbnails,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.thumbnails,
    },
  },
  args: {
    layers: 3,
  },
  argTypes: {
    children: {
      table: { category: 'Functionality' },
      description: 'Image nodes for the thumbnails. Existing alt text is used in the selection control name. Controls support Tab, Enter, and Space and announce the selected state without requiring new props.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    onSelect: {
      table: { category: 'Functionality' },
      description: 'Callback when a new thumbnail is selected including the index of the selection.',
      action: 'thumb selected and callback triggered',
    },
    layers: {
      table: { category: 'Functionality' },
      description: 'The number of layers will be the amount of rows or columns of thumbnails shown. May be 1, 2 or 3 layers. May be horizontal or vertical layers.',
    },
    thumbHeight: {
      table: { category: 'Functionality' },
      description: 'The static height of the individual thumbnail, defaults to 90.',
    },
    thumbWidth: {
      table: { category: 'Functionality' },
      description: 'The static width of the individual thumbnail, defaults to 90.',
    },
    orientation: {
      table: { category: 'Functionality' },
      description: 'The orientation of the thumbnails can be portrait or landscape.',
    },
  },
}

const ThumbnailsStory = (args) => (
  <Thumbnails
    {...args}
  >
    <img
      alt="text"
      src={thumb1}
    />
    <img
      alt="text"
      src={thumb2}
    />
    <img
      alt="text"
      src={thumb3}
    />
    <img
      alt="text"
      src={thumb4}
    />
    <img
      alt="text"
      src={thumb5}
    />
    <img
      alt="text"
      src={thumb6}
    />
    <img
      alt="text"
      src={thumb1}
    />
    <img
      alt="text"
      src={thumb2}
    />
    <img
      alt="text"
      src={thumb3}
    />
    <img
      alt="text"
      src={thumb4}
    />
    <img
      alt="text"
      src={thumb5}
    />
    <img
      alt="text"
      src={thumb6}
    />
  </Thumbnails>
)

export const Base = ThumbnailsStory.bind({})

Base.args = {
  id: 'Thumbnails-story',
}

// component changes notes - ensure component is added with unique id to versions.js
export const ChangeNotes = () => <ComponentChangeNotes
  id={components.thumbnails.id}
/>
