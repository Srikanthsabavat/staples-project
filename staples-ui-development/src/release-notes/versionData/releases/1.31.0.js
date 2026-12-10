/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.31.0',
  releaseDate: '04/03/23',
  description: '23Q1 Sprint 5 bug fixes and patch BETA',
  type: releaseTypes.final,
  released: true,
  breakingBeta: '1.31.0-beta.0',
  breakingChanges: [
    {
      type: ticketTypes.enhancement,
      componentId: components.carousel.id,
      jira: ['PLATTEAM-470'],
      summary:
        'Carousel rewrite. The Carousel and OffsetCarousel have been rewritten and implemetned new designs. DEVELOPERS: The props have changed. Please read through the documentation to see the changed props.',
      developer: authors.emily,
      requestor: [requestors.ux],
      change: changeTypes.breaking,
    },
  ],
  changes: [
    {
      type: ticketTypes.bug,
      componentId: components.filter.id,
      jira: ['PLATTEAM-1162', 'PLATTEAM-1171', 'PLATTEAM-1174'],
      summary:
        'Made fixes for Dropdown and Filter component to reduce the space between dropdown and dropdown button. Please note: To solve this issue, SortBy dropdown now opens on click only.',
      developer: authors.audra,
      requestor: [requestors.gus],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.drawer.id,
      jira: [
        'PLATTEAM-1167',
        'PLATTEAM-1170',
        'PLATTEAM-1182',
        'PLATTEAM-1179',
      ],
      summary: 'Drawer changes revert',
      developer: authors.vinod,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.rating.id,
      jira: ['PLATTEAM-1010'],
      summary: 'Changing the rating stars to allow for more percise stars.',
      developer: authors.emily,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-976'],
      summary:
        'Global height fix for Subsearch, TextInput, Dropdown, and Filter',
      developer: authors.audra,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.textinput.id,
      jira: ['PLATTEAM-454'],
      summary: 'Added error states for TextInput Typeahead',
      developer: authors.audra,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.button.id,
      jira: ['PLATTEAM-1045'],
      summary:
        'Staples-UI Button Variant - Allow for Popover (& Tooltip) Actions',
      developer: authors.basu,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.badge.id,
      jira: ['PLATTEAM-1106'],
      summary: 'Staples UI Badge Type Addition - Staples Choice',
      developer: authors.basu,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.drawer.id,
      jira: ['PLATTEAM-262'],
      summary:
        'List details page became scrollable if user navigate back to edit list drawer from secondary DQ drawer',
      developer: authors.vinod,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-969'],
      summary:
        'BackToTop button needs to be visible as soon as sticky container fixed at top',
      developer: authors.pooja,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.circleicon.id,
      jira: ['PLATTEAM-984'],
      summary: 'Remove ada feature for icon',
      developer: authors.pooja,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.breadcrumbs.id,
      jira: ['PLATTEAM-845'],
      summary: 'resolving issue for small breakpoiunt use case.',
      developer: authors.pooja,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.drawer.id,
      jira: ['PLATTEAM-750'],
      summary: 'Chaing the animated transitoin between drawer sizes.',
      developer: authors.basu,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
  ],
}
