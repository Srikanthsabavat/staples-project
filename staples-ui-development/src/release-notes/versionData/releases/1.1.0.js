/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.1.0',
    releaseDate: '12/08/21',
    description: 'Q4 Sprint 2 enhancements and fixes',
    released: true,
    type: releaseTypes.final,
    changes: [
      {
        type: 'new',
        componentId: components.visualfilter.id,
        jira: ['ECUF-7975'],
        summary: 'Visula Filter component used to filter results.',
        developer: authors.radha,
        requestor: [requestors.ux],
      },
      {
        type: 'enhancement',
        componentId: components.link.id,
        jira: ['ECUF-8640'],
        summary: 'UAT improvements for Link.',
        developer: authors.pooja,
        requestor: [requestors.ux],
      },
      {
        type: ticketTypes.new,
        componentId: components.filter.id,
        jira: ['ECUF-8570'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.nidhi,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.circleicon.id,
        jira: ['ECUF-8325'],
        summary: 'Themable icon within a colored circle.',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: 'new',
        componentId: components.dropdown.id,
        jira: ['ECUF-7521'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.audra,
        requestor: [requestors.platform],
      },
      {
        type: 'enhancement',
        componentId: components.link.id,
        jira: ['ECUF-8636'],
        summary: 'Additional props for Link component.',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.textarea.id,
        jira: ['ECUF-8468'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.mohan,
        requestor: [requestors.platform],
      },
      {
        type: 'other',
        componentId: components.library.id,
        jira: ['ECUF-8637'],
      },
      {
        type: 'soon', // for coming soon section, only summary is needed
        summary:
          'We will be focusing on enhancing the white label support components based on UAT and domain team feedback. This includes the Link, Button, Icon and Drawer components.',
      },
      {
        type: 'spotlight',
        subject: 'UX Platform Team', // subject of spotlight for title
        summary:
          'The UX dev team supports the Staples UI library, the ele-ui library and the NextJS platform.',
      },
      {
        type: ticketTypes.new,
        componentId: components.radio.id,
        jira: ['ECUF-8540'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.vinod,
        requestor: [requestors.platform],
      },
      {
        type: ticketTypes.new,
        componentId: components.checkbox.id,
        jira: ['ECUF-8540'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.vinod,
        requestor: [requestors.platform],
      },
    ],
  }
