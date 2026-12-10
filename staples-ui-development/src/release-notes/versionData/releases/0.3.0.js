/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '0.3.0',
    releaseDate: '10/07/21',
    description:
      'This is our first ALPHA version of the library. It includes Storybook documentation, unit testing with Jest and React Testing Library, and css-in-js Styled-components and an inital batch of components. Many library wide features have been added.',
    released: true,
    type: releaseTypes.final,
    changes: [
      {
        type: ticketTypes.new,
        componentId: components.library.id,
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.emily,
      },
      {
        type: ticketTypes.new,
        componentId: components.icon.id,
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.emily,
      },
      {
        type: ticketTypes.new,
        componentId: components.library.id,
        summary: 'Fonts added.',
        developer: authors.emily,
      },
      {
        type: ticketTypes.new,
        componentId: components.library.id,
        summary: 'Unit Testing feature added.',
        developer: authors.emily,
      },
      {
        type: ticketTypes.new,
        componentId: components.library.id,
        summary: 'Styled components library feature added.',
        developer: authors.emily,
      },
      {
        type: ticketTypes.new,
        componentId: components.button.id,
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.emily,
      },
      {
        type: ticketTypes.new,
        componentId: components.badge.id,
        jira: ['ECUF-7471'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.nidhi,
      },
      {
        type: ticketTypes.new,
        componentId: components.notificationbubble.id,
        jira: ['ECUF-7472'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.vinod,
      },
      {
        type: ticketTypes.new,
        componentId: components.toggle.id,
        jira: ['ECUF-7445'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.audra,
      },
      {
        type: ticketTypes.new,
        componentId: components.progressindicator.id,
        jira: ['ECUF-7531'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.nidhi,
      },
      {
        type: ticketTypes.new,
        componentId: components.toastbar.id,
        jira: ['ECUF-7541'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.nidhi,
      },
      {
        type: ticketTypes.new,
        componentId: components.spinner.id,
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.pooja,
      },
      {
        type: ticketTypes.new,
        componentId: components.droplet.id,
        jira: ['ECUF-7519'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.radha,
      },
      {
        type: ticketTypes.new,
        componentId: components.library.id,
        jira: ['ECUF-7680'],
        summary: 'Linting library feature added.',
        developer: authors.rocky,
      },
      {
        type: ticketTypes.new,
        componentId: components.label.id,
        jira: ['ECUF-7680'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.rocky,
      },
      {
        type: ticketTypes.new,
        componentId: components.subsearch.id,
        jira: ['ECUF-7537'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.vinod,
      },
      {
        type: ticketTypes.new,
        componentId: components.card.id,
        jira: ['ECUF-7512'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.nidhi,
      },
      {
        type: ticketTypes.new,
        componentId: components.modal.id,
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.radha,
      },
      {
        type: ticketTypes.new,
        componentId: components.rating.id,
        jira: ['ECUF-7534'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.vinod,
      },
      {
        type: ticketTypes.new,
        componentId: components.tabs.id,
        jira: ['ECUF-7538'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.audra,
      },
      {
        type: ticketTypes.new,
        componentId: components.library.id,
        jira: ['ECUF-7516'],
        summary:
          'Creating all standardized Sparq colors to be used within the library.',
        developer: authors.emily,
      },
    ],
  }
