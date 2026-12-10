import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Pagination } from './Pagination'

export default {
  title: 'Components/Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.pagination,
    },
  },
  args: {
    itemsPerPageOptions: [],
    showFastForward: false,
  },
  argTypes: {
    totalItems: {
      table: { category: 'Appearance' },
      description: 'Sets the number of items for component.',
    },
    showControls: {
      table: { category: 'Appearance' },
      description: 'Sets visibility of pagination controls.',
    },
    showViewAll: {
      table: { category: 'Appearance' },
      description: 'Sets visibility of view all link.',
    },
    showLabel: {
      table: { category: 'Appearance' },
      description: 'Sets visibility of pagination label. Default value is true',
    },
    itemsPerPage: {
      table: { category: 'Behavior' },
      description: 'The number of items displayed per page.',
    },
    itemsPerPageOptions: {
      table: { category: 'Behavior' },
      description: 'The number of items displayed per page. If this prop is provided, itemsPerPage will be ignored',
    },
    startIndex: {
      table: { category: 'Behavior' },
      description: 'Sets the starting page by index.',
    },
    onPageSelect: {
      action: 'page changed',
      table: { category: 'Callbacks' },
      description: 'Callback when a page changes. Provides the current page.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Determines size of button for the pagination dropdown. Defaults to lg.',
    },
    customText: {
      table: { category: 'Appearance' },
      description: 'Sets the text for pagination.',
    },
    showFastForward: {
      control: { type: 'boolean' },
      table: { category: 'Appearance' },
      description: 'When enabled, shows First Page («) and Last Page (») buttons at the far left and right of the pagination controls.',
    },
  },
}

const PaginationStory = (args) => (
  <Pagination
    totalItems={200}
    itemsPerPage={10}
    {...args}
  />
)

export const Base = PaginationStory.bind({
  showControls: true,
  showViewAll: true,
  showLabel: true,
})

export const WithFastForward = PaginationStory.bind({})
WithFastForward.args = {
  showFastForward: true,
  showControls: true,
  showLabel: true,
}
WithFastForward.storyName = 'With Fast Forward Buttons'

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.pagination.id}
/>
