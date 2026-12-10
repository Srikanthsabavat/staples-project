/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.2.0',
    releaseDate: '12/17/21',
    description: 'Q4 Sprint 3 enhancements and fixes',
    released: true,
    type: releaseTypes.final,
    changes: [
      {
        type: 'enhancement',
        componentId: components.button.id,
        jira: ['ECUF-8799', 'ECUF-8639'],
        summary:
          'UAT enhancements to Button including width prop and icon spacing.',
        developer: authors.emily,
        requestor: [requestors.ptdo],
      },
      {
        type: 'enhancement',
        componentId: components.tabs.id,
        jira: ['ECUF-8588'],
        summary:
          'Enhancement to Tabs including breakpoint fixes and carousel integration.',
        developer: authors.audra,
        requestor: [requestors.platform],
      },
      {
        type: 'enhancement',
        componentId: components.library.id,
        jira: ['ECUF-8721'],
        summary: 'Adding id and className props to every component.',
        developer: authors.emily,
        requestor: [requestors.ptdo],
      },
      {
        type: 'enhancement',
        componentId: components.library.id,
        jira: ['ECUF-8791'],
        summary:
          'Making storybook documentation more consistent between components.',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: 'new',
        componentId: components.library.id,
        jira: ['ECUF-7480'],
        summary: 'Adding version release notes to library.',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: 'spotlight',
        subject: 'White Label Initiative', // subject of spotlight for title
        summary:
          'Previously the support of white labels such as HiTouch was done by including CSS override files that would alter the styling of ele-ui components by hardcoding the auto-generated class names when included by a SSI. This approach is brittle and very difficult to maintain. With global themeing introduced in Staples UI, domain teams no longer have to worry about branded components. The changes needed for HiTouch and any future white labels will be defined within the library and change based on a single parameter that is defined at the web app level. Any branded component coming from Staples UI will be themed based on this parameter. After domain teams incorporate Staples UI future white labels will only require changes in Staples UI and no changes in domain code.',
      },
    ],
  }
