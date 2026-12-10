/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.76.0',
  releaseDate: '06/23/2025',
  type: releaseTypes.final,
  description: '2025 Q2 Sprint 4',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.bug,
      componentId: components.radio.id,
      jira: ['PLATTEAM-3792, PLATTEAM-3761'],
      summary: 'Remove padding-left from radio button options',
      developer: authors.amit,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.table.id,
      jira: ['PLATTEAM-3691'],
      summary: 'Table with toggle on a left column',
      developer: authors.amit,
      requestor: [requestors.custprofmgmt],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.segmentedcontrols.id,
      jira: ['PLATTEAM-3663, PLATTEAM-3781'],
      summary: 'Segmented controls component',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-3769'],
      summary:
        'Product selector dropdown is not working correctly with using keyboard only.',
      developer: authors.amit,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-3803'],
      summary:
        'ADA | When increasing the qty value, selected qty dropdown value is out of sight',
      developer: authors.amit,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.visualfilter.id,
      jira: ['PLATTEAM-3747, PLATTEAM-3773'],
      summary: 'Visual Filters | spacing between cards is inconsistent',
      developer: authors.keerthana,
      requestor: [requestors.categorypages],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.visualfilter.id,
      jira: ['PLATTEAM-3721, PLATTEAM-3678'],
      summary:
        'keyboard actions are not working for "User Type" options in manage user page',
      developer: authors.amit,
      requestor: [requestors.custprofmgmt],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.optionpicker.id,
      jira: ['P2PTEAM-47367'],
      summary:
        'Protection plan option picker gets selected on clicking the helper icon.',
      developer: authors.amit,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.imageCarousel.id,
      jira: ['PLATTEAM-3711, PLATTEAM-3771'],
      summary: 'ADA | Chevrons disappears from the hero image on sku page',
      developer: authors.yash,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.tooltip.id,
      jira: ['PLATTEAM-3793, PLATTEAM-3719'],
      summary:
        'ADA | Tooltipis not announced and info in Tooltip is not shared with user in Voiceover',
      developer: authors.richard,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.optionpicker.id,
      jira: ['PLATTEAM-3707, PLATTEAM-3783'],
      summary: 'Option Picker component state not read by screen reader | ADA',
      developer: authors.amit,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
  ],
}
