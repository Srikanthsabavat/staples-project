/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.4.0',
    releaseDate: '01/12/22',
    description: 'Q4 Sprint 5 enhancements and fixes',
    released: true,
    type: releaseTypes.final,
    changes: [
      {
        type: 'new',
        componentId: components.grid.id,
        jira: ['ECUF-7522'],
        summary: 'Staples UI now have Grid component',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: 'bug',
        componentId: components.button.id,
        jira: ['ECUF-8946'],
        summary:
          'Buttons are now Keyboard accessible. When user hits Enter, respective action takes place.',
        developer: authors.emily,
        requestor: [requestors.sim2],
      },
      {
        type: 'bug',
        componentId: components.link.id,
        jira: ['ECUF-8840'],
        summary: 'Fixed the link alignment issue',
        developer: authors.emily,
        requestor: [requestors.sim2],
      },
      {
        type: 'new',
        componentId: components.icon.id,
        jira: ['ECUF-8650'],
        summary: 'Added icons for saved printer & announcement',
        developer: authors.nidhi,
        requestor: [requestors.gmp],
      },
      {
        type: 'enhancement',
        componentId: components.notificationbubble.id,
        jira: ['ECUF-8664'],
        summary: 'Notification bubble now supports custom icons',
        developer: authors.nidhi,
        requestor: [requestors.sbacc],
      },
      {
        type: 'enhancement',
        componentId: components.tabs.id,
        jira: ['ECUF-8883'],
        summary: 'Added callback to tabs',
        developer: authors.audra,
        requestor: [requestors.rewsys],
      },
      {
        type: 'enhancement',
        componentId: components.visualfilter.id,
        jira: ['ECUF-8718'],
        summary: 'Added click state, ada compliance & visual enhancements',
        developer: authors.vinod,
        requestor: [requestors.ux],
      },
      {
        type: 'enhancement',
        componentId: components.dropdown.id,
        jira: ['ECUF-8470'],
        summary: 'Dropdown is now ADA compliant',
        developer: authors.pooja,
        requestor: [requestors.gus],
      },
      {
        type: 'bug',
        componentId: components.drawer.id,
        jira: ['ECUF-8851'],
        summary:
          'Ensured the Drawer would not reopen unexpectedly when user closed it using Keyboard controls ',
        developer: authors.emily,
        requestor: [requestors.gmp],
      },
      {
        type: 'enhancement',
        componentId: components.drawer.id,
        jira: ['ECUF-8872'],
        summary:
          'Fixed the truncation issue of the drawer in smaller view dimensions',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: 'enhancement',
        componentId: components.library.id,
        jira: ['ECUF-8837'],
        summary:
          'Made sure that any string being passed to components is sanitized prior to acceptance',
        developer: authors.radha,
        requestor: [requestors.platform],
      },
      {
        type: 'bug',
        componentId: components.drawer.id,
        jira: ['ECUF-8875'],
        summary:
          'Resolved numerous issues with the Drawer component produced by IE11 use',
        developer: authors.nidhi,
        requestor: [requestors.platform],
      },
      {
        type: 'bug',
        componentId: components.responsiveimage.id,
        jira: ['ECUF-8868'],
        summary: 'Fixed console errors produced by the Image components',
        developer: authors.vinod,
        requestor: [requestors.platform],
      },
      {
        type: 'new',
        componentId: components.link.id,
        jira: ['ECUF-8820'],
        summary: 'Created the Link icon to the UI Library',
        developer: authors.nidhi,
        requestor: [requestors.platform],
      },
      {
        type: 'bug',
        componentId: components.subsearch.id,
        jira: ['ECUF-8602'],
        summary:
          'Prevented text from overlapping with the X button of the Subsearch component',
        developer: authors.nidhi,
        requestor: [requestors.platform],
      },
      {
        type: 'other',
        componentId: components.library.id,
        jira: ['ECUF-8246'],
        summary: 'Researched the correct default margins for components',
        developer: authors.emily,
        requestor: [requestors.platform],
      },
      {
        type: 'other',
        componentId: components.library.id,
        jira: ['ECUF-8814'],
      },
      {
        type: 'spotlight',
        subject: 'New Team Member',
        summary:
          'We are excited to welcome Colin Macdonald, who has joined Staples UI Library team as a Product Management Rotational.',
      },
    ],
  }
