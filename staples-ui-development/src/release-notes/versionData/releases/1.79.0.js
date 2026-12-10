/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.79.0',
  releaseDate: '08/11/2025',
  type: releaseTypes.final,
  description: '2025 Q3 Sprint 1',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.bug,
      componentId: components.progressindicator.id,
      jira: ['PLATTEAM-3896, PLATTEAM-3950'],
      summary: 'Progress Indicator Bug',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.table.id,
      jira: ['PLATTEAM-3944'],
      summary:
        'Keyboard function not working in Table component\'s "moreOptions" 3 dots',
      developer: authors.amit,
      requestor: [requestors.custprofmgmt],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-3956'],
      summary: 'Staples-UI Pre-Commit lint validation implementation',
      developer: authors.keerthana,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.optionpicker.id,
      jira: ['P2PTEAM-50414'],
      summary: 'Option picker - Issues related to Staples UI Publish',
      developer: authors.yash,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.optionpicker.id,
      jira: ['PLATTEAM-3967'],
      summary: 'Option Picker ADA enhancements',
      developer: authors.yash,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
  ],
}
