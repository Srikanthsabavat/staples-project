/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.93.0',
  releaseDate: '05/04/2026',
  type: releaseTypes.final,
  description: '2026 Q1 Sprint 6',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.bug,
      componentId: components.dropdown.id,
      jira: [
        'PLATTEAM-4781',
        'PLATTEAM-4782',
        'PLATTEAM-4783',
        'PLATTEAM-4784',
      ],
      summary: 'Multiple Bug fixes in type ahead dropdown.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-4831'],
      summary:
        'Made many ada improvements to dropdown, expecially around type ahead.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.caution,
    },

    {
      type: ticketTypes.bug,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-4816'],
      summary: 'On dropdown open scroll to selected value didnt always work',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.bug,
      componentId: components.icon.id,
      jira: ['PLATTEAM-4813'],
      summary: 'icon color fix for add-ons',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.bug,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-4814'],
      summary: 'Better aria label.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-4817'],
      summary: 'Dropdown, stop scrolling screen when at top or bottom.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.imageCarousel.id,
      jira: ['PLATTEAM-4196'],
      summary: 'Removing Next as dependency of Staples-ui',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.caution,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-4858'],
      summary: 'Quantity ada rework.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-4872'],
      summary: 'Multiple edge cases and quantity butotn enhancments..',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-4812'],
      summary: 'Quantity button goes back to button when clicking checkmark.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-4838'],
      summary: 'Quantity button default value greater than maz.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-4837'],
      summary:
        'Quantity button goes back to button when hitting enter in textbox.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.filter.id,
      jira: ['PLATTEAM-4819'],
      summary: 'Filter required prop.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.filter.id,
      jira: ['PLATTEAM-4820'],
      summary: 'Filter error message prop.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.filter.id,
      jira: ['PLATTEAM-4821'],
      summary: 'Filter can fill space provided.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-4824'],
      summary: 'Add type ahead input callback',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['P2PTEAM-61670'],
      summary: 'Trending Icon',
      developer: authors.keerthana,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.pagination.id,
      jira: ['PLATTEAM-4703'],
      summary: 'Pagination fast forward button.',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },

    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['PLATTEAM-2783'],
      summary: 'New sa logo.',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
  ],
}
