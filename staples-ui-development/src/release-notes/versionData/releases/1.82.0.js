/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.82.0',
    releaseDate: '09/22/2025',
    type: releaseTypes.final,
    description: '2025 Q3 Sprint 4',
    released: releaseTypes.final,
    breakingBeta: '1.80.alpha.14',
    breakingChanges: [
      {
        type: ticketTypes.enhancement,
        componentId: components.offsetcarousel.id,
        jira: ['PLATTEAM-4033'],
        summary: 'Carousel/ Offset Carousel: Update to the buttons (chevron)',
        developer: authors.amit,
        requestor: [requestors.ux],
        change: changeTypes.breaking,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.offsetcarousel.id,
        jira: ['PLATTEAM-4034', 'PLATTEAM-4105'],
        summary: 'Carousel/ Offset Carousel: Adding of scroll bar on hover',
        developer: authors.richard,
        requestor: [requestors.ux],
        change: changeTypes.breaking,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.offsetcarousel.id,
        jira: ['PLATTEAM-4035'],
        summary: 'Carousel/ Offset Carousel: Scroll behavior and initial state of the carousel',
        developer: authors.richard,
        requestor: [requestors.ux],
        change: changeTypes.breaking,
      },
    ],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-4075'],
        summary: 'Add icon and logo assets to Staples UI library',
        developer: authors.amit,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.library.id,
        jira: ['PLATTEAM-4028'],
        summary: 'Staples-UI : Remove eslint-disable/stylelint-disable statements',
        developer: authors.keerthana,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
    ],
  }
