/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.58.0',
    releaseDate: '08/29/24',
    type: releaseTypes.final,
    description: 'Q3 Sprint 2 changes',
    released: releaseTypes.final,
    breakingBeta: '',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-2797'],
        summary:
          'Payment Methods : DotCom OCP Include Klarna logo in the Staples UI Library',
        developer: authors.emily,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.quantity.id,
        jira: ['P2DTEAM-38631'],
        summary:
          'Optimize / Document the Quantity and Add to Cart components on the PDP page. DEVELOPERS: There are no code changes necessary for this breaking change. We are giving extra time for domain teams to test since this is a high-traffic component; please test all places where quantity selector appears.',
        developer: authors.jeffreySweeney,
        requestor: [requestors.lpd],
        change: changeTypes.breaking,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.responsiveimage.id,
        jira: ['P2PTEAM-29764'],
        summary: 'JS Bundle Size Reduction: Staples-UI Migration',
        developer: authors.nidhi,
        requestor: [requestors.p2p],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.subsearch.id,
        jira: ['PLATTEAM-2841'],
        summary:
          'Hitting enter button should trigger search functionality in SubSearch',
        developer: authors.amit,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.subsearch.id,
        jira: ['PLATTEAM-2903'],
        summary:
          'QE5 [SBA/DOTCOM]: Suggestion Dropdown is not closing in Add Items drawer after search by using ENTER key',
        developer: authors.amit,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.toastbar.id,
        jira: ['PLATTEAM-2681'],
        summary: 'Toast Component Variant Updates.',
        developer: authors.trishla,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.toastbar.id,
        jira: ['PLATTEAM-2893'],
        summary:
          'Revert the changes that removed the two toast variants - failure and warning',
        developer: authors.trishla,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
    ],
  }
