import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Breadcrumbs } from './Breadcrumbs'
import { BreadcrumbsDocs, BreadcrumbsCode } from './Breadcrumbs.docs'

export default {
  title: 'Components/Navigation/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    // describing of each control field
    routes: {
      table: { category: 'Markup' },
      description: 'An array that provides the link and title for the breadcrumb items',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component that is applied to the breadcrumbs container',
    },
    onClick: {
      action: 'breadcrumb clicked',
      table: { category: 'Callbacks' },
      description: 'Fires when breadcrumb item is clicked',
    },
    isLastEleClickable: {
      table: { category: 'Appearance' },
      description: 'The option to either display the final step in breadcrumbs as a clickable link or not. ',
    },
    backBtnText: {
      table: { category: 'Appearance' },
      description: 'Optional prop to add back button. To add back button, must pass in a non-empty string (such as "Back")',
    },
    backBtnURL: {
      table: { category: 'Appearance' },
      description: 'Optional prop to add back button custom URL. Default is empty string',
    },
    backBtnOnClick: {
      table: { category: 'Callbacks' },
      description: 'Optional prop to add onClick callback for back button. Default is null',
    },
    moreText: {
      table: { category: 'Appearance' },
      description: 'Optional prop to add more details about the breadcrumbs',
    },
    moreTextURL: {
      table: { category: 'Appearance' },
      description: 'Optional prop to add more text custom URL. Default is empty string',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'Set the inline height for breadcrumbs. Height props allow numbers only',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.breadcrumbs,
    },
    docs: {
      description: {
        component: BreadcrumbsDocs,
      },
      source: {
        code: BreadcrumbsCode,
      },
    },
  },
}

const links = [
  {
    title: 'Home',
    link: 'https://www.staples.com',
    item: '',
    model: '',
  },
  {
    title: 'Paper & Stationery',
    link: 'https://www.staples.com/Paper-Stationery/cat_SC1676',
    item: '',
    model: '',
  },
  {
    title: 'Filler Paper',
    link: 'https://www.staples.com/Filler-Paper/cat_CL161811',
    item: '',
    model: '',
  },
  {
    title: 'Card Stock',
    link: 'https://www.staples.com/Filler-Paper/cat_CL161811',
    item: '',
    model: '',
  },
  {
    title: 'Neenah Bright White Cardstock ',
    link: 'https://www.staples.com',
    item: '123456',
    model: '891011BC',
  },
]

const BreadcrumbsExample = (args) => <Breadcrumbs
  {...args}
/>

const BreadcrumbsBackExample = () => (
  <Breadcrumbs
    backBtnText="Back"
    routes={links}
    moreText="More White Cardstock"
  />
)

export const Base = BreadcrumbsExample.bind({})
export const BackButton = BreadcrumbsBackExample.bind({})

Base.args = {
  routes: links,
  backBtnText: '',
  moreText: '',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.breadcrumbs.id}
/>
