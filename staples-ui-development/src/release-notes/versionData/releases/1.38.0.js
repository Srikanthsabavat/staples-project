/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.38.0',
    releaseDate: '08/23/23',
    type: releaseTypes.final,
    description: '23Q3 Sprint 2 changes',
    released: releaseTypes.final,
    breakingBeta: '1.37.0-beta.9',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.bug,
        componentId: components.visualfilter.id,
        jira: ['PLATTEAM-1712'],
        summary:
          'Qe101 Visual filters Icons overlapping the header bottom bar fly out',
        developer: authors.basu,
        requestor: [requestors.lpd],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.dropdown.id,
        jira: ['PLATTEAM-1417'],
        summary: 'First item in Drop down list is not visible',
        developer: authors.basu,
        requestor: [requestors.ptd],
        change: changeTypes.backwards,
      },
    ],
  }
