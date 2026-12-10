/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.95.0',
    releaseDate: '06/02/2026',
    type: releaseTypes.final,
    description: '2026 Q2 Sprint 2',
    released: releaseTypes.final,
    breakingBeta: '',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.build.id,
        jira: ['PLATTEAM-4942'],
        summary: 'Removed src test and story files from staples ui consumed node module.',
        developer: authors.richard,
        requestor: [requestors.richard],
        change: changeTypes.caution,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.test.id,
        jira: ['PLATTEAM-x'],
        summary: 'axe core unit tests',
        developer: authors.richard,
        requestor: [requestors.richard],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.ai.id,
        jira: ['PLATTEAM-4938'],
        summary: 'Ai md files to assist with integrations added to build',
        developer: authors.richard,
        requestor: [requestors.richard],
        change: changeTypes.caution,
      },
            {
        type: ticketTypes.bug,
        componentId: components.subsearch.id,
        jira: ['P2PTEAM-63457'],
        summary: 'Scroll was not prope when using arrow keys, also fixed a bug with active descendent and value.  Can have an effect on typeahead textinput too',
        developer: authors.richard,
        requestor: [requestors.lpd],
        change: changeTypes.backwards,
      },

    ],
  }
