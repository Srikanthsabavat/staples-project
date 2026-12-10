/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.90.0',
  releaseDate: '03/17/2026',
  type: releaseTypes.final,
  description: '2026 Q1 Sprint 3',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['PLATTEAM-4685'],
      summary: 'Added icons like add-ons, backward-icon',
      developer: authors.keerthana,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.offsetcarousel.id,
      jira: ['PLATTEAM-4497'],
      summary:
        'Removal of tile focus when manually scrolling in offset carousel.',
      developer: authors.richard,
      requestor: [requestors.lpd],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.bug,
      componentId: components.singleDatePicker.id,
      jira: ['PLATTEAM-4497'],
      summary: 'Removal of blue line in calendar dropdown.',
      developer: authors.keerthana,
      requestor: [requestors.ars],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.button.id,
      jira: ['PLATTEAM-4669'],
      summary: 'Style bug fix for cart qty button.',
      developer: authors.keerthana,
      requestor: [requestors.cart],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-4622'],
      summary: 'Adding support for dissabled options in th edropdown.',
      developer: authors.sumit,
      requestor: [requestors.cart],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-4597'],
      summary: 'Bulk pricing ui enhancement.',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['PLATTEAM-4683'],
      summary: 'BOFIS icon',
      developer: authors.keerthana,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
  ],
}
