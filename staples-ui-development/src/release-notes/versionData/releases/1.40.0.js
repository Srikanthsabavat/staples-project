/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.40.0',
    releaseDate: '09/19/23',
    type: releaseTypes.final,
    description: '23Q3 Sprint 3 changes',
    released: releaseTypes.final,
    breakingBeta: '',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-1550'],
        summary:
          'Loyalty icons should not have circles, replace icons and add to Circle Icon.',
        developer: authors.emily,
        requestor: [requestors.loyalty],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-1698'],
        summary: 'replace mkt-gift with new icon and rename.',
        developer: authors.emily,
        requestor: [requestors.ux],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.breadbox.id,
        jira: ['PLATTEAM-1779'],
        summary: 'Expose an aria-label prop on Breadbox parent level',
        developer: authors.basu,
        requestor: [requestors.p2p],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-1729'],
        summary: 'Add Icon - Easy Rewards Card',
        developer: authors.basu,
        requestor: [requestors.loyalty],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.dropdown.id,
        jira: ['PLATTEAM-780'],
        summary:
          'Next delivery by calendar(Delivery Date Picker) and Delivery frequency dropdown(Delivery Dropdown) is not responsive for 1024 resolution',
        developer: authors.basu,
        requestor: [requestors.ars],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.dropdown.id,
        jira: ['PLATTEAM-1523'],
        summary:
          'Label font size not getting change by using props labelFontsize in Dropdown component',
        developer: authors.vinodJadhav,
        requestor: [requestors.ptd],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.table.id,
        jira: ['PLATTEAM-1769'],
        summary: 'Table 2.0 | Remaining GUS, UX Enhancements',
        developer: authors.amit,
        requestor: [requestors.gus, requestors.ux],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-1751'],
        summary: 'Merge icon',
        developer: authors.amit,
        requestor: [requestors.ars],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.table.id,
        jira: ['PLATTEAM-1763', 'PLATTEAM-1777'],
        summary:
          'Enhance the new Staples UI table component to allow components inside the rows & columns. Disable automatic sorting that is being applied on the first column of the table.',
        developer: authors.amit,
        requestor: [requestors.approvals, requestors.specials],
        change: changeTypes.backwards,
      },
    ],
  }
