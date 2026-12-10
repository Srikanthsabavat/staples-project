/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.98.1-alpha.0',
  releaseDate: '07/10/2026',
  type: releaseTypes.alpha,
  description: 'PLATTEAM-5057 dynamic load alpha',
  released: releaseTypes.alpha,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.offsetcarousel.id,
      jira: ['PLATTEAM-5057'],
      summary: 'OffsetCarousel onArrowClick now receives a shouldLoadMore flag so apps can request more tiles when users reach the dynamic loading threshold.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.carousel.id,
      jira: ['PLATTEAM-5057'],
      summary: 'Carousel onArrowClick now receives a shouldLoadMore flag so apps can request more tiles when users reach the dynamic loading threshold.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.offsetcarousel.id,
      jira: ['PLATTEAM-5057'],
      summary: 'OffsetCarousel dynamic loading now remains reachable through keyboard and screen reader navigation when visual arrows are hidden, and focus moves near newly loaded tiles.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.carousel.id,
      jira: ['PLATTEAM-5057'],
      summary: 'Carousel dynamic loading now remains reachable through keyboard and screen reader navigation when visual arrows are hidden, and focus moves near newly loaded tiles.',
      developer: authors.richard,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.chore,
      componentId: components.storybook.id,
      jira: ['PLATTEAM-5057'],
      summary: 'Added internal Storybook coverage for Carousel and OffsetCarousel dynamic loading examples.',
      developer: authors.richard,
      requestor: [requestors.richard],
      change: changeTypes.internal,
    },
  ],
}
