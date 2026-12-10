/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.80.0',
  releaseDate: '08/25/2025',
  type: releaseTypes.final,
  description: '2025 Q3 Sprint 2',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['PLATTEAM-3979'],
      summary: 'New Icons',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.library.id,
      jira: ['PLATTEAM-4048'],
      summary: 'Styles are not loading for product tiles',
      developer: authors.amit,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-3895', 'PLATTEAM-4006'],
      summary: 'Staples-UI Pre-Commit lint for .scss files',
      developer: authors.keerthana,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-3956'],
      summary:
        'Fix issues in Staples-UI Pre-Commit lint validation implementation',
      developer: authors.keerthana,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-3740', 'PLATTEAM-3901'],
      summary: 'Storybook upgrade documentation',
      developer: authors.keerthana,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
  ],
}
