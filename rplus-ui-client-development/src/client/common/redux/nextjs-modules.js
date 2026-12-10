import sharedState from '../../commonComponents/redux/reducers';

import fetchInitialDataState from './reducers';
// adding to common modules because this middleware is used on all pages
import { analyticsMiddleware } from '../analytics/redux/analytics-middleware';

export default [
  {
    id: '@euf/ele-app-rplus/initial-data-req-reducer',
    reducerMap: fetchInitialDataState,
    middlewares: [
      analyticsMiddleware
    ]
  },
  {
    id: '@euf/ele-app-rplus/shared-state-reducer',
    reducerMap: sharedState
  }
];