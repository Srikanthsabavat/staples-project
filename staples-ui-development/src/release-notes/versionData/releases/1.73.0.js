/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.73.0',
  releaseDate: '05/12/2025',
  type: releaseTypes.final,
  description: '2025 Q2 Sprint 1',
  released: releaseTypes.final,
  breakingBeta: '1.68.0-richard.42',
  breakingChanges: [
    {
      type: ticketTypes.enhancement,
      componentId: components.accordion.id,
      jira: ['PLATTEAM-3634'],
      summary: 'Refactor Accordion ',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.breaking,
    },
  ],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['PLATTEAM-3605'],
      summary: 'Custom search icon for SA header',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.tooltip.id,
      jira: ['PLATTEAM-3604'],
      summary:
        'ADA Issue - Pressing enter key on autorestock callout on PTs not triggering the Autorestock drawer',
      developer: authors.amit,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.formik.id,
      jira: ['PLATTEAM-3606'],
      summary:
        'Selected Auto-suggested value is removed from Phone number field when editing any other field within the Edit delivery details drawer',
      developer: authors.amit,
      requestor: [requestors.checkoutfraud],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-3652'],
      summary: 'Additional updates to quantity stepper',
      developer: authors.amit,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.drawer.id,
      jira: ['PLATTEAM-3609'],
      summary:
        'Changes will not be saved message is not shown on hitting ESC key - non working use cases',
      developer: authors.amit,
      requestor: [requestors.ars],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.button.id,
      jira: ['PLATTEAM-3635'],
      summary: 'ADA - Delivery Date Picker: Subscription Detail Page Dropdowns',
      developer: authors.keerthana,
      requestor: [requestors.ars],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-3651'],
      summary: 'Host ele-ui reset files in staples-ui',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.chore,
      componentId: components.library.id,
      jira: ['PLATTEAM-3641'],
      summary:
        '*** Reverted in 1.73.1 & Deffered due to IDM dependency !!!!! **** XXXXX Add Email Validation to TextInput Component XXXXX',
      developer: authors.richard,
      requestor: [requestors.recsbundling],
      change: changeTypes.none,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-3641'],
      summary: 'Add Email Validation to TextInput Component',
      developer: authors.richard,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
  ],
}
