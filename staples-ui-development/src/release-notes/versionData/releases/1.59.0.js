/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.59.0',
    releaseDate: '09/11/24',
    type: releaseTypes.final,
    description: 'Q3 Sprint 3 changes',
    released: releaseTypes.final,
    breakingBeta: '',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.table.id,
        jira: ['PLATTEAM-2781'],
        summary:
          'Add limit to the number of shift+click rows a user can select',
        developer: authors.amit,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.breakpoint.id,
        jira: ['PLATTEAM-1876'],
        summary: 'Refine use of useBreakpoint hook',
        developer: authors.emily,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.carousel.id,
        jira: ['PLATTEAM-2600'],
        summary:
          'ADA Compliance: Image Carousel alt text, focus of arrow button to be revisited',
        developer: authors.trishla,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.dropdown.id,
        jira: ['PLATTEAM-2535'],
        summary: 'Dropdown label styles are inconsistent',
        developer: authors.trishla,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-2833'],
        summary: 'Optimize logo component for performance',
        developer: authors.emily,
        requestor: [requestors.lpd],
        change: changeTypes.backwards,
      },
    ],
  }
