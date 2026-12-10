/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.13.0',
    releaseDate: '05/18/22',
    description: 'Q2 Sprint 1 enhancements and fixes',
    released: true,
    type: releaseTypes.final,
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.dropdown.id,
        jira: ['ECUF-9272'],
        summary:
          'Ensured the Dropdown Component is integrated with FormikElement. Please note onDropdownSelect prop has changed to onChange.',
        developer: authors.rocky,
        requestor: [requestors.platform],
        change: changeTypes.breaking,
      },
      {
        type: ticketTypes.new,
        componentId: components.dropdown.id,
        jira: ['ECUF-9792'],
        summary: 'Allow users to align content area with Dropdown',
        developer: authors.emily,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.formik.id,
        jira: ['ECUF-9964'],
        summary:
          'Enhanced the Formik Form field with special character validation.',
        developer: authors.radha,
        requestor: [requestors.sbacc],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.new,
        componentId: components.formik.id,
        jira: ['ECUF-9274'],
        summary:
          'Created the FormikElement wrapper to ensure decoupling between Form Components and Formik.',
        developer: authors.radha,
        requestor: [requestors.platform],
        change: changeTypes.none,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.checkbox.id,
        jira: ['ECUF-9804'],
        summary: 'ADA fix for the Customers Bought Together Checkboxes.',
        developer: authors.basu,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.radio.id,
        jira: ['ECUF-9769'],
        summary: 'Fixed keyboard navigation for Radio button groups.',
        developer: authors.basu,
        requestor: [requestors.rewsys],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.table.id,
        jira: ['ECUF-9712'],
        summary:
          'Fixed the Table Component shaking while scrolling horizontally.',
        developer: authors.vinod,
        requestor: [requestors.rewsys],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.accordion.id,
        jira: ['ECUF-9942'],
        summary:
          'Set the fix height and width to Accordion content that was causing UI Issues.',
        developer: authors.vinod,
        requestor: [requestors.gmp],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.accordion.id,
        jira: ['ECUF-9719'],
        summary: 'Provided a callback property for the Accordion Component.',
        developer: authors.audra,
        requestor: [requestors.rewsys],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.new,
        componentId: components.notificationbubble.id,
        jira: ['ECUF-9260'],
        summary:
          'Updated the code snippets on the Notificaion Bubble Component page.',
        developer: authors.pooja,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.quantity.id,
        jira: ['ECUF-8811'],
        summary: 'Fixed the aria-label for the Quantity Picker in ele-UI.',
        developer: authors.pooja,
        requestor: [requestors.gmp],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.drawer.id,
        jira: ['ECUF-9838'],
        summary: 'Checklist of Drawer',
        developer: authors.vinod,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
    ],
  }
