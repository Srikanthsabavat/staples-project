/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.98.0',
  releaseDate: '07/02/2026',
  type: releaseTypes.final,
  description: '2026 Q2 Sprint 5',
  released: releaseTypes.final,
  breakingBeta: '',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.tokens.id,
      jira: ['PLATTEAM-4592'],
      summary: 'Introduced the new token system with breaking token name and file entry-point changes. Consumers should load staples-ui/dist/styles/tokens/tokens.css once globally, use staples-ui/dist/styles/tokens/tokens.scss for the combined SCSS entry point, and run npm run tokens:migrations:breaking:fix or sui-cli-tokens-migrate --fix --breaking-tokens src to apply supported token renames.',
      developer: authors.keerthana,
      requestor: [requestors.platform],
      change: changeTypes.breaking,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.tokens.id,
      jira: ['PLATTEAM-4592'],
      summary: 'Added generated color and typography token outputs, including CSS custom properties, JavaScript modules, SCSS files, and combined token entry points for application imports.',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.caution,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.tokens.id,
      jira: ['PLATTEAM-4592'],
      summary: 'Updated generated JavaScript and SCSS token exports to resolve to raw token values while continuing to publish CSS custom-property files for global application usage.',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.tokens.id,
      jira: ['PLATTEAM-4592'],
      summary: 'Expanded token documentation with contextual token selection guidance, object-style typography examples, and Storybook notes that CSS custom-property var() usage is not the supported token path until Edge IE mode support is removed.',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.tokens.id,
      jira: ['PLATTEAM-4905'],
      summary: 'Added elevation shadow tokens to the generated token system.',
      developer: authors.amit,
      requestor: [requestors.platform],
      change: changeTypes.caution,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.cli.id,
      jira: ['PLATTEAM-4592', 'PLATTEAM-5048'],
      summary: 'Added CLI migration support for renamed semantic, state, overlay, Workplace, palette, typography, brand, and legacy color tokens, with fixture coverage for supported breaking migrations.',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
  ],
}
