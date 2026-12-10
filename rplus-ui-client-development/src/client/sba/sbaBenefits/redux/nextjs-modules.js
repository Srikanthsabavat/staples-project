import reducer from './reducers';
import commonModules from '../../../common/redux/nextjs-modules'

export default [
  ...commonModules,
  {
    id: '@euf/ele-app-rplus/sbaBenefits-reducer',
    reducerMap: reducer
  }
];
