/* eslint-disable quotes */
/* eslint-disable no-unused-vars */
import { requestors, authors, changeTypes, components, releaseTypes, ticketTypes } from '../constants'

export default {
    version: '1.86.0',
    releaseDate: '12/08/2025',
    type: releaseTypes.final,
    description: '2025 Q4 Sprint 2',
    released: releaseTypes.beta,
    breakingBeta: '',
    breakingChanges: [],
    changes: [
      {
        type: ticketTypes.enhancement,
        componentId: components.checkbox.id,
        jira: ['PLATTEAM-4335'],
        summary: 'Unit tests',
        developer: authors.amit,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.visualfilter.id,
        jira: ['PLATTEAM-4366'],
        summary: 'Default Visual filter prop change',
        developer: authors.richard,
        requestor: [requestors.ux],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.colors.id,
        jira: ['PLATTEAM-4189'],
        summary: 'Build fix',
        developer: authors.keerthana,
        requestor: [requestors.ux],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.formik.id,
        jira: ['P2DTEAM-55400'],
        summary: 'Email regex changed to not support sequntial periods',
        developer: authors.richard,
        requestor: [requestors.p2d],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.enhancement,
        componentId: components.optionpicker.id,
        jira: ['PLATTEAM-4354'],
        summary: 'Option Picker ADA enhancements',
        developer: authors.richard,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
      {
        type: ticketTypes.bug,
        componentId: components.visualfilter.id,
        jira: ['P2PTEAM-55485'],
        summary: 'VF did not work as expected when aspectratio default was true with images',
        developer: authors.richard,
        requestor: [requestors.platform],
        change: changeTypes.backwards,
      },
    ],
  }
