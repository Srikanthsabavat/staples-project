/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.70.0',
  releaseDate: '03/24/2025',
  type: releaseTypes.final,
  description: '2025 Q1 Sprint 4',
  released: releaseTypes.final,
  breakingBeta: '1.68.0-richard.16',
  breakingChanges: [
    {
      type: ticketTypes.enhancement,
      componentId: components.verticalcarousel.id,
      jira: ['PLATTEAM-3405'],
      summary: 'Vertical carousel enhancements',
      developer: authors.richard,
      requestor: [requestors.pdp],
      change: changeTypes.breaking,
    },
  ],
  changes: [
    {
      type: ticketTypes.bug,
      componentId: components.tabs.id,
      jira: ['PLATTEAM-3457'],
      summary:
        'Unified Header_small breakpoint_Issue with the screen focus when user selects different available tab options',
      developer: authors.amit,
      requestor: [requestors.ptd],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.image.id,
      jira: ['PLATTEAM-3487'],
      summary: 'tabIndex prop on Image component is not working',
      developer: authors.amit,
      requestor: [requestors.ptd],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.toggle.id,
      jira: ['PLATTEAM-3416'],
      summary:
        'In Toggle with Square Button icon is not highlighted when text is long',
      developer: authors.richard,
      requestor: [requestors.recsbundling],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.singleDatePicker.id,
      jira: ['P2PTEAM-41575'],
      summary:
        'Custom delivery date defaults to next date even when user does not choose any date',
      developer: authors.richard,
      requestor: [requestors.cart],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.offsetcarousel.id,
      jira: ['PLATTEAM-2562'],
      summary: 'Indentation for Offset Carousel',
      developer: authors.revati,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-3434, PLATTEAM-3089'],
      summary:
        'Issue with OptionHTML click in dropdown component and formik And Issue with passing width to Dropdown inside FormikElement',
      developer: authors.revati,
      requestor: [requestors.cart],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.singleDatePicker.id,
      jira: ['PLATTEAM-3491, PLATTEAM-3398, PLATTEAM-3304'],
      summary: 'DatePicker issue (Backdates and future dates allowed)',
      developer: authors.revati,
      requestor: [requestors.platform],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-3497'],
      summary:
        'DOTCOM/SA ARS : In Subscription Details page click on the NDD dropdown and if user clicks outside the NDD dropdown getting toast notification without selecting the dates',
      developer: authors.amit,
      requestor: [requestors.list],
      change: changeTypes.backwards,
    },
  ],
}
