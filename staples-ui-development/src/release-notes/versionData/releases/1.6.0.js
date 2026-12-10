/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.6.0',
  releaseDate: '02/03/22',
  description: 'Q4 Sprint 6 I&P enhancements and fixes',
  released: true,
  type: releaseTypes.final,
  changes: [
    {
      type: ticketTypes.bug,
      componentId: components.button.id,
      jira: ['SIM2-7106'],
      summary:
        'Fixing submit button issue, for login. Bringing back className for Button.',
      developer: authors.emily,
      change: changeTypes.backwards,
    },
    {
      type: 'bug',
      componentId: components.radio.id,
      jira: ['ECUF-9250'],
      summary:
        'RadioButton component now accepts selectedValue value after initial render.',
      developer: authors.radha,
      requestor: [requestors.rewsys],
      change: changeTypes.backwards,
    },
    {
      type: 'bug',
      componentId: components.drawer.id,
      jira: ['ECUF-9263'],
      summary: 'You can now launch drawers on the storybook demo pages ',
      developer: authors.radha,
      requestor: [requestors.platform],
      change: changeTypes.none,
    },
    {
      type: 'enhancement',
      componentId: components.icon.id,
      jira: ['ECUF-9245'],
      summary: 'Added Notification Bell icon to Staples UI library',
      developer: authors.vinod,
      requestor: [requestors.sbacc],
      change: changeTypes.none,
    },
    {
      type: 'bug',
      componentId: components.drawer.id,
      jira: ['ECUF-8957'],
      summary:
        'Drawer is now keyboard accessible, and prevent default is controlled by prop, defaulting to true. For SUBMIT buttons, please send false.',
      developer: authors.radha,
      requestor: [requestors.search],
      change: changeTypes.breaking,
    },
    {
      type: 'other',
      componentId: components.library.id,
      jira: ['ECUF-9261'],
      change: changeTypes.none,
    },
    {
      type: ticketTypes.bug,
      componentId: components.drawer.id,
      jira: ['ECUF-9296', 'ECUF-9302'],
      summary: 'To fix drawer launch issue',
      developer: authors.radha,
      requestor: [requestors.search],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.radio.id,
      jira: ['ECUF-9250'],
      summary:
        'RadioButton component now accepts selectedValue value after initial render.',
      developer: authors.radha,
      requestor: [requestors.rewsys],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.drawer.id,
      jira: ['ECUF-9263'],
      summary: 'You can now launch drawers on the storybook demo pages ',
      developer: authors.radha,
      requestor: [requestors.platform],
      change: changeTypes.none,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['ECUF-9245'],
      summary: 'Added Notification Bell icon to Staples UI library',
      developer: authors.vinod,
      requestor: [requestors.sbacc],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.drawer.id,
      jira: ['ECUF-8957'],
      summary:
        'Drawer is now keyboard accessible, and prevent default is controlled by prop, defaulting to true. For SUBMIT buttons, please send false.',
      developer: authors.radha,
      requestor: [requestors.search],
      change: changeTypes.backwards,
    },
    {
      type: 'story',
      componentId: components.button.id,
      jira: ['ECUF-8991'],
      summary:
        'Applied PTD CSS overrides on Staples-UI CSS components in QA environments',
      developer: authors.radha,
      requestor: [requestors.platform],
    },
    {
      type: 'bug',
      componentId: components.tooltip.id,
      jira: ['ECUF-9242'],
      summary:
        'Fixed the length of time it takes the cartridges drawer to open.',
      developer: authors.rocky,
      requestor: [requestors.scacc],
    },
    {
      type: 'story',
      componentId: components.breadcrumbs.id,
      jira: ['ECUF-8730'],
      summary:
        'Includes many updates to Breadcrumbs component such as appearance and ADA compliance.',
      developer: authors.audra,
      requestor: [requestors.platform],
    },
    {
      type: 'story',
      componentId: components.button.id,
      jira: ['ECUF-9052'],
      summary: 'Added the aria-label prop to the button component',
      developer: authors.emily,
      requestor: [requestors.platform],
    },
    {
      type: 'bug',
      componentId: components.popover.id,
      jira: ['ECUF-9050'],
      summary: 'Fixed the backgroundColor prop of the Popover component',
      developer: authors.audra,
      requestor: [requestors.platform],
    },
    {
      type: 'bug',
      componentId: components.grid.id,
      jira: ['ECUF-9253'],
      summary: 'Added a Page level container to the Staples-UI Library',
      developer: authors.emily,
      requestor: [requestors.platform],
    },
  ],
}
