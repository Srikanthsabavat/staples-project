
/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.106.0',
  releaseDate: '11/09/2026',
  type: releaseTypes.final,
  description: '2026 Q4 Sprint 1',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.accordion.id,
      jira: [],
      summary: 'Made changes to ids and forced unique id by default for ada.',
      developer: authors.richard,
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.storybook.id,
      jira: [],
      summary: 'Put in Storybook overrides to resolve ada issues in their library to reduce errors when testing with Level Access..',
      developer: authors.richard,
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.library.id,
      jira: [],
      summary: 'Updated Q4 publish schedule, simplified table layout, and removed bug deadlines to reflect priority-based fixes.',
      developer: authors.richard,
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.colors.id,
      jira: ['PLATTEAM-5412'],
      summary: 'Added a new red color to legacy color map so lpd can manage the branding changes without code changes just CMS',
      developer: authors.richard,
      requestor: requestors.lpd,
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.breakpoint.id,
      jira: ['PLATTEAM-5365'],
      summary: 'Refactor: eliminate circular initialization logic and reduce unnecessary state updates.',
      developer: authors.richard,
      requestor: requestors.lpd,
      change: changeTypes.caution,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.image.id,
      jira: ['PLATTEAM-5388'],
      summary: 'Refactor: remove SVG placeholders, render image sources during SSR, and rely on native lazy loading.',
      developer: authors.richard,
      requestor: requestors.lpd,
      change: changeTypes.caution,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.responsiveimage.id,
      jira: ['PLATTEAM-5388'],
      summary: 'Refactor: render responsive image sources during SSR and simplify native lazy loading behavior.',
      developer: authors.richard,
      requestor: requestors.lpd,
      change: changeTypes.caution,
    },
  ],
}
