/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '0.4.0',
    releaseDate: '10/25/21',
    type: releaseTypes.final,
    description:
      'This is our first BETA version of the library. Creating the library template and merging in the initially created components of the ALPHA version. It includes Storybook documentation, unit testing with Jest and React Testing Library, and css-in-js Styled-components. Each component is a refactor from a class-based component to hooks-based components.',
    released: true,
    changes: [
      {
        type: ticketTypes.new,
        componentId: components.breadcrumbs.id,
        jira: ['ECUF-7369'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.audra,
      },
      {
        type: ticketTypes.new,
        componentId: components.link.id,
        jira: ['ECUF-7524'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.audra,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.droplet.id,
        jira: ['ECUF-8298'],
        summary: 'Improvement of hooks design patterns.',
        developer: authors.radha,
      },
      {
        type: ticketTypes.new,
        componentId: components.carousel.id,
        jira: ['ECUF-7514'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.nidhi,
      },
      {
        type: ticketTypes.new,
        componentId: components.breakpoint.id,
        jira: ['ECUF-7605'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.rocky,
      },
      {
        type: ticketTypes.new,
        componentId: components.progressindicator.id,
        jira: ['ECUF-8147'],
        summary:
          'Refactor of component to hooks, storybook story, unit-testing and prop redesign.',
        developer: authors.vinod,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.toastbar.id,
        jira: ['ECUF-8144'],
        summary: 'Includes improvements to component.',
        developer: authors.pooja,
      },
      {
        type: ticketTypes.new,
        componentId: components.spinner.id,
        jira: ['ECUF-8255'],
        summary: 'Adding an unbranded spinner to support white label theming.',
        developer: authors.emily,
      },
    ],
  }
