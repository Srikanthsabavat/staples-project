/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.0.0',
    releaseDate: '11/16/21',
    description: 'First major version of Staples UI',
    released: true,
    type: releaseTypes.final,
    changes: [
      {
        type: ticketTypes.new,
        componentId: components.tooltip.id,
        jira: ['ECUF-7529'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.rocky,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.popover.id,
        jira: ['ECUF-7529'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.rocky,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.drawer.id,
        jira: ['ECUF-7518'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.pagination.id,
        jira: ['ECUF-7527'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.vinod,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.swipe.id,
        jira: ['ECUF-7543'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.kostya,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.thumbnailcarousel.id,
        jira: ['ECUF-7546'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.pooja,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.timer.id,
        jira: ['ECUF-8237'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.kostya,
        requestor: [requestors.platform],
      },
      {
        type: 'new',
        componentId: components.library.id,
        jira: ['ECUF-7479'],
        summary:
          'Adding global theming to the library including Drawer, Button and Icon theming based on global parameter.',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: 'new',
        componentId: components.herocarousel.id,
        jira: ['ECUF-7513'],
        summary: 'Adding the base component to the library, hooks refactor.',
        developer: authors.kostya,
        requestor: [requestors.platform],
      },
    ],
  }
