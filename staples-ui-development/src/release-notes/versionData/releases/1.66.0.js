/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.66.0',
  releaseDate: '01/28/25',
  type: releaseTypes.final,
  description: 'Q4 Sprint 6 and I&P',
  released: releaseTypes.final,
  breakingBeta: 'n/a',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.bug,
      componentId: components.textinput.id,
      jira: ['PLATTEAM-3377'],
      summary:
        'Inconsistent Phone Number Formatting in Staples-UI TextInput (type="phone")',
      developer: authors.harish,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.grid.id,
      jira: ['PLATTEAM-3332'],
      summary: 'SBA MVP-SKU Page is broken in IE11',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.singleDatePicker.id,
      jira: ['PLATTEAM-3328'],
      summary:
        'ARS : In SDP click on the NDD dropdown and if user clicks outside the ndd dropdown getting 500 error',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-3325'],
      summary: 'Two quantities getting highlighted for surcharge sku',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.grid.id,
      jira: ['PLATTEAM-2962'],
      summary: 'Grid enhancements(Row / Column)',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.breaking,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: ['PLATTEAM-3006'],
      summary: 'Reduce the amount of the fonts',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.breaking,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.popover.id,
      jira: ['PLATTEAM-3287'],
      summary:
        'ADA - After EcoID popover is opened, Tab navigation control is not going inside the EcoID popover',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-3313'],
      summary:
        'In cart page qty dropdrown two quantities are highlighted (both 0 and 1)',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-3218'],
      summary: 'Dropdown Styling - Multiline Label',
      developer: authors.revati,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.textinput.id,
      jira: ['PLATTEAM-3296'],
      summary:
        'TextInput - Not honoring maxLength when type is number and for normal use cases minLength is not working',
      developer: authors.keerthana,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.textinput.id,
      jira: ['PLATTEAM-2289'],
      summary: 'TextInput | Refactor Regex',
      developer: authors.trishla,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.singleDatePicker.id,
      jira: ['PLATTEAM-3304'],
      summary: 'DatePicker issue(Backdates and future dates allowed)',
      developer: authors.trishla,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
  ],
}
