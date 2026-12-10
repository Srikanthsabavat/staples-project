/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.42.0',
    releaseDate: '10/17/23',
    type: releaseTypes.final,
    description: '23Q3 Sprint 6',
    released: releaseTypes.final,
    breakingBeta: '',
    breakingChanges: [
      {
        type: ticketTypes.enhancement,
        componentId: components.visualfilter.id,
        jira: ['PLATTEAM-1828'],
        summary: 'Update Icon colors for Visual Filters component',
        developer: authors.vinod,
        requestor: [requestors.cms, requestors.lpd],
        change: changeTypes.breaking,
      },
    ],
    changes: [
      {
        type: ticketTypes.bug,
        componentId: components.herocarousel.id,
        jira: ['PLATTEAM-1730', 'PLATTEAM-1843'],
        summary:
          'HeroCarousel component to accept the prop to pause the auto rotation && QE1- banner autorotation does not stop after pause until after one banner rotation.',
        developer: [authors.vinod, authors.nikita],
        requestor: [requestors.lpd],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.carousel.id,
        jira: ['PLATTEAM-1445'],
        summary: 'Passive Updates - Carousel Prop',
        developer: authors.basu,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.offsetcarousel.id,
        jira: ['PLATTEAM-1650'],
        summary:
          '8/2-Qe101/Canary- side by side carousal shows no Sku tiles when the Bucket is resized from XS to Large',
        developer: authors.amit,
        requestor: [requestors.lpd],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.icon.id,
        jira: ['PLATTEAM-1557'],
        summary:
          'Remove PayPal Icon and add as Logo. DEVELOPERS: Please replace Icon with name="paypal" with Logo component of the same name.',
        developer: authors.nikita,
        requestor: [requestors.ux],
        change: changeTypes.breaking,
      },
    ],
  }
