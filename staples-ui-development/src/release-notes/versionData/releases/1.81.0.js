/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.81.0',
    releaseDate: '09/08/2025',
    type: releaseTypes.final,
    description: '2025 Q3 Sprint 3',
    released: releaseTypes.final,
    breakingBeta: '1.80.alpha.4',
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
    ],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.table.id,
        jira: ['PLATTEAM-3979'],
        summary: 'Table with sticky column on right side',
        developer: authors.amit,
        requestor: [requestors.custacctmgmt],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.library.id,
        jira: ['PLATTEAM-4078'],
        summary: 'Staples-UI : React Upgrade from v16 to v18',
        developer: authors.amit,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.library.id,
        jira: ['PLATTEAM-4051'],
        summary: 'Staples-UI Pre-Commit lint for .scss files',
        developer: authors.keerthana,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
    ],
  }
