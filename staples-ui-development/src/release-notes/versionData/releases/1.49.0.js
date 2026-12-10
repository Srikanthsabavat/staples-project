/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.49.0',
    releaseDate: '4/9/24',
    type: releaseTypes.final,
    description: '2023 Q1 Sprint 5 changes',
    released: releaseTypes.final,
    breakingBeta: '',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.bug,
        componentId: components.library.id,
        jira: ['PLATTEAM-2398'],
        summary: 'Update to publish schedule.',
        developer: authors.emily,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.datepicker.id,
        jira: ['PLATTEAM-2266'],
        summary: 'Date picker is not selecting the dates properly',
        developer: authors.basu,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.carousel.id,
        jira: ['PLATTEAM-2330'],
        summary: 'CWV - Vertical Carousel Images Width / Height',
        developer: authors.basu,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.grid.id,
        jira: ['PLATTEAM-1995'],
        summary:
          'Grid breaking change - previously added to the breaking change beta.',
        developer: authors.emily,
        requestor: [requestors.platform],
        change: changeTypes.breaking,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.datepicker.id,
        jira: ['PLATTEAM-2246'],
        summary:
          'Date picker: disable dates outside of minDate/maxDate set range.',
        developer: authors.nikita,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.rating.id,
        jira: ['PLATTEAM-2378'],
        summary: 'Ratings Component: Tooltip / Popover Suppression Prop.',
        developer: authors.nikita,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.breadcrumbs.id,
        jira: ['PLATTEAM-2159'],
        summary: 'Breadcrumb - Add height prop',
        developer: authors.vinodJadhav,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.modal.id,
        jira: ['PLATTEAM-2370'],
        summary: 'Prop to remove Back button from Modal Component.',
        developer: authors.vinodJadhav,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
    ],
  }
