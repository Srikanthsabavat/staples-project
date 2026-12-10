/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
  version: '1.68.0',
  releaseDate: '02/25/25',
  type: releaseTypes.final,
  description:
    '2025 Q1 Sprint 2; Please use 1.68.1 as it includes bugfix changes',
  released: releaseTypes.final,
  breakingBeta: 'n/a',
  breakingChanges: [],
  changes: [
    {
      type: ticketTypes.enhancement,
      componentId: components.calendar.id,
      jira: ['PLATTEAM-3250', 'PLATTEAM-3396'],
      summary:
        '03/05 | Ability to have a link component to click on that will open the calendar date picker',
      developer: authors.richard,
      requestor: [requestors.cart],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.new,
      componentId: components.visualfilter.id,
      jira: ['PLATTEAM-3322', 'PLATTEAM-3395'],
      summary:
        '03/05 | Visual Filter Enhancement - Rectangle background + 1.68.1 Bug Fix included',
      developer: authors.richard,
      requestor: [requestors.search],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.new,
      componentId: components.pagination.id,
      jira: ['PLATTEAM-3358', 'PLATTEAM-3384'],
      summary: '03/05 | SA/.COM: Enhanced filters, Product quantity',
      developer: authors.keerthana,
      requestor: [requestors.ptd],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.new,
      componentId: components.imageCarousel.id,
      jira: ['PLATTEAM-3364'],
      summary:
        '03/05 | Enhance Image Carousel to replace existing PDP Page Image Slider component',
      developer: authors.richard,
      requestor: [requestors.pdp],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.enhancement,
      componentId: components.formik.id,
      jira: ['PLATTEAM-3367', 'PLATTEAM-3394'],
      summary: '03/05 | formvalues rendering in URL when using slow internet',
      developer: authors.richard,
      requestor: [requestors.gus, requestors.loyalty],
      change: changeTypes.backwards,
    },
    {
      type: ticketTypes.bug,
      componentId: components.dropdown.id,
      jira: ['PLATTEAM-1856'],
      summary:
        '03/05 | ADA - SDP: Sort By Screenreader - Selected value not being read',
      developer: authors.revati,
      requestor: [requestors.gus, requestors.loyalty],
      change: changeTypes.none,
    },
    {
      type: ticketTypes.bug,
      componentId: components.carousel.id,
      jira: ['PLATTEAM-3314', 'PLATTEAM-3397'],
      summary:
        '03/05 | QE102 : IE11 : Product tile alignment issue in the carousels across the site (Cart, OCP and home page)',
      developer: authors.richard,
      requestor: [requestors.cart, requestors.lpd],
      change: changeTypes.none,
    },
    {
      type: ticketTypes.new,
      componentId: components.visualfilter.id,
      jira: ['PLATTEAM-3322', 'PLATTEAM-3395'],
      summary: '03/05 | Visual Filter Enhancement - Rectangle background',
      developer: authors.richard,
      requestor: [requestors.search],
      change: changeTypes.backwards,
    },
  ],
}
