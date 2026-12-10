import { intlReducer } from 'react-intl-redux';
import { siteVariablesReducer } from '@ecuf/common/src/redux/reducers';
import spaLoadingReducer from './spa-loading-reducer';
import hfReduxModule from '@euf/ele-hf/src/redux/nextjs-module';

const baseReduxModule = [
  hfReduxModule,
  {
    id: 'base',
    reducerMap: {
      siteVariables: siteVariablesReducer,
      intl: intlReducer,
      spaLoading: spaLoadingReducer
    }
  }
];

export default baseReduxModule;
