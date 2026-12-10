/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.67.0',
  releaseDate: '02/11/25',
  type: releaseTypes.final,
  description: 'Q1 2025 Sprint 1',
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
      type: ticketTypes.enhancement,
      componentId: components.imageCarousel.id,
      jira: ['PLATTEAM-3364'],
      summary:
        'Enhance Image Carousel to replace existing PDP Page Image Slider component',
      developer: authors.richard,
      requestor: [requestors.pdp],
      change: changeTypes.none,
    },
    {
      type: ticketTypes.bug,
      componentId: components.offsetcarousel.id,
      jira: ['PLATTEAM-3306'],
      summary:
        'Fix carousel items display issues from XS to Small breakpoint change',
      developer: authors.keerthana,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.new,
      componentId: components.icon.id,
      jira: ['PLATTEAM-3108'],
      summary: 'New Binding-icon adding to Staples-UI Icon list',
      developer: authors.revati,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.checkbox.id,
      jira: ['PLATTEAM-3249'],
      summary: 'Staples Checkbox customization enhancement to pass customCss',
      developer: authors.revati,
      requestor: [requestors.browsenav],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.filter.id,
      jira: ['PLATTEAM-3299'],
      summary: 'ADA | Filter not opening with screenreader for Windows Users',
      developer: authors.revati,
      requestor: [requestors.browsenav],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.filter.id,
      jira: ['PLATTEAM-3295'],
      summary:
        'ADA - Keyboard tab focus skipping Blocked CTA | Popover - ele-ui to Staples-ui',
      developer: authors.amitshekar,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.textinput.id,
      jira: ['PLATTEAM-2979'],
      summary:
        'Texinput with typeAhead variant throws error when special characters are entered',
      developer: authors.keerthana,
      requestor: [requestors.ptd],
      change: changeTypes.backwards,
    },
  ],
}
