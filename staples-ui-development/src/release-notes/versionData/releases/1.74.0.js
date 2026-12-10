/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.74.0',
  releaseDate: '05/27/2025',
  type: releaseTypes.final,
  description: '2025 Q2 Sprint 2',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['PLATTEAM-3692'],
      summary: 'Staples Advantage Logo Change in Library',
      developer: authors.amit,
      requestor: [requestors.checkoutfraud],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.textinput.id,
      jira: ['PLATTEAM-3315'],
      summary:
        'ADA-In Safari browser, pressing Tab key or (Shift+Tab) is not taking the focus to action buttons within the textInput field, while it works in chrome browser',
      developer: authors.amit,
      requestor: [requestors.gus],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.tabs.id,
      jira: ['PLATTEAM-3417'],
      summary:
        'Tabs component not adding focus when setting activeTab programmatically',
      developer: authors.amit,
      requestor: [requestors.print],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.accordion.id,
      jira: ['PLATTEAM-3677', 'PLATTEAM-3608'],
      summary:
        'The typeahead text input filter list is hidden within the accordion on the Purchase History page',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.thumbnailcarousel.id,
      jira: ['PLATTEAM-2603', 'PLATTEAM-3679'],
      summary: 'ADA Compliance: Thumbnail Carousel',
      developer: authors.keerthana,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.radio.id,
      jira: ['PLATTEAM-3680', 'PLATTEAM-3553'],
      summary: 'Radio button enhancement',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.offsetcarousel.id,
      jira: ['PLATTEAM-3670'],
      summary: 'Offset carousel slider - mobile issues |',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.accordion.id,
      jira: ['PLATTEAM-3634'],
      summary: 'Refactor Accordion',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.breaking,
    },
    {
      type: ticketTypes.bug,
      componentId: components.library.id,
      jira: ['PLATTEAM-3708'],
      summary:
        'The font weight of tooltip content and few links in Cart and OCP are different',
      developer: authors.richard,
      requestor: [requestors.checkoutfraud],
      change: changeTypes.backwards,
    },
  ],
}
