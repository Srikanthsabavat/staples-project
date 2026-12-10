import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import InkDropsIcon from '../../icons/ink-drops'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { ProductHighlight } from './ProductHighlight'

export default {
  title: 'Components/Icons/ProductHighlight',
  component: ProductHighlight,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  args: {
    icon: <InkDropsIcon
      color="color_black"
      size={52}
    />,
    textColor: 'color_black',
    highlight: ['Output type', 'Black & White'],
    variant: 'vertical',
  },
  argTypes: {
    color: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Deprecated legacy icon color. Set color on the rendered icon instead.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Deprecated legacy icon size. Set size on the rendered icon instead.',
    },
    fontSize: {
      table: { category: 'Appearance' },
      description: 'Sets the font size for the second line of the text, "sm" or "md".',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    textColor: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Markup' },
      description: 'Sets the color of the text that appears under the icon.',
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
    highlight: {
      table: { category: 'Appearance' },
      description: 'Sets the text that appears under the icon.',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'Placement of products are vertical and horizontal. Default is vertical',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.productHighlight,
    },
  },
}

const ProductHighlightStory = (args) => <ProductHighlight
  {...args}
/>

export const Base = ProductHighlightStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.producthighlight.id}
/>
