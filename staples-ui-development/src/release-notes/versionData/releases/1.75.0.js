/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.75.0',
  releaseDate: '06/09/2025',
  type: releaseTypes.final,
  description: '2025 Q2 Sprint 3',
  released: releaseTypes.final,
  breakingBeta: '1.68.0-richard.59',
  breakingChanges: [
    {
      type: ticketTypes.enhancement,
      componentId: components.formik.id,
      jira: ['PLATTEAM-3725, PLATTEAM-3710'],
      summary:
        'Formik Element Wrapper for TextInput (FormikElement) – Change to Align typeRegex Prop Handling',
      developer: authors.richard,
      requestor: [requestors.platform],
      change: changeTypes.breaking,
    },
  ],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.icon.id,
      jira: ['PLATTEAM-3683, PLATTEAM-3726'],
      summary: 'Update the upload icon',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.formik.id,
      jira: ['PLATTEAM-3709, PLATTEAM-3727'],
      summary:
        'Auto populate city, state,zipcode issue when we have multiple location search input fields',
      developer: authors.amit,
      requestor: [requestors.custprofmgmt],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.quantity.id,
      jira: ['PLATTEAM-3744'],
      summary: 'Quantity component - Dropdown with pricing enhancements',
      developer: authors.amit,
      requestor: [requestors.ux],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.icon.id,
      jira: ['PLATTEAM-3764'],
      summary: 'Upload icon always renders as Black color',
      developer: authors.amit,
      requestor: [requestors.print],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.verticalcarousel.id,
      jira: ['PLATTEAM-3716'],
      summary:
        'Thumbnails not displayed when 6th image is reached using keyboard TAB key navigation',
      developer: authors.richard,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.popover.id,
      jira: ['PLATTEAM-3730, PLATTEAM-3703'],
      summary:
        'Event Bubbling is happening on keypress event of triggered element',
      developer: authors.yash,
      requestor: [requestors.print],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.popover.id,
      jira: ['PLATTEAM-3751'],
      summary:
        'Delete Button is not working in Warranty and assembly sections in cart page,Coupon drawer and condensed cart in Checkout page',
      developer: authors.yash,
      requestor: [requestors.checkoutfraud],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.popover.id,
      jira: ['P2PTEAM-46580'],
      summary: 'ADA | Focus skips 4 star and below ratings in review snapshot',
      developer: authors.yash,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
  ],
}
