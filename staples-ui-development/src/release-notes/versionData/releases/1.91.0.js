/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.91.0',
    releaseDate: '03/31/2026',
    type: releaseTypes.final,
    description: '2026 Q1 Sprint 4',
    released: releaseTypes.final,
    breakingBeta: '',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.font.id,
        jira: ['PLATTEAM-4625'],
        summary: 'Typography variables added.',
        developer: authors.richard,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.button,
        componentId: components.quantity.id,
        jira: ['PLATTEAM-4706'],
        summary: 'Quantity button fix',
        developer: authors.richard,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },

    ],
  }
