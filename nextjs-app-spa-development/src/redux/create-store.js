import { createStore as createDynamicStore } from 'redux-dynamic-modules';
import { getThunkExtension } from 'redux-dynamic-modules-thunk';
import baseReduxModule from './base-redux-module';
import {
  composeWithDevTools as composeWithLogOnlyDevTools
} from 'redux-devtools-extension/logOnly';

const createStore = (initialState = {}, initialPageModules = []) => {
  // If `initialPageModules` is included, it means that the `initialState` likely has state that is
  // handled by the modules. We need to get rid of the modules' state keys from `initialState`
  // because the store needs to initialize with only the keys that are included in the base set of
  // reducers.
  const baseInitialState = Object.entries(initialState).reduce((accum, [stateKey, state]) => {
    const initialStateContainsModuleKey = initialPageModules.some(
      (reduxModule) => reduxModule.reducerMap && reduxModule.reducerMap[stateKey]
    );

    if (initialStateContainsModuleKey) {
      return accum;
    }

    accum[stateKey] = state;
    return accum;
  }, {});

  // src/redux/create-store.js
  function normalizeModules(modulesLike) {
    const resolved = typeof modulesLike === 'function' ? modulesLike() : modulesLike;

    // Always get to a flat array of module objects
    const list = (Array.isArray(resolved) ? resolved : [resolved]).flat(Infinity);

    // console.log('[reduxModules] ids =', list.map(m => (m && (m.id || m.key || '<?>'))));

    return list.map((m, idx) => {
      if (!m || typeof m !== 'object') {
        throw new Error('Module is not an object at index ' + idx);
      }

      // Support legacy shapes if you have any
      if (!m.reducerMap && m.reducer && m.key) {
        m = { id: m.id || m.key, reducerMap: { [m.key]: m.reducer } };
      }

      if (!m.reducerMap || typeof m.reducerMap !== 'object' || !Object.keys(m.reducerMap).length) {
        throw new Error(`Module ${m.id || '<unnamed>'} has no valid reducerMap`);
      }
      return m;
    });
  }

  // Create dynamic store with thunk extension and devtools configuration
  const store = createDynamicStore({
    initialState: baseInitialState,
    extensions: [getThunkExtension()],
    advancedComposeEnhancers: process.env.NODE_ENV !== 'development'
      ? composeWithLogOnlyDevTools({})
      : undefined
  }, baseReduxModule);

  store.removePageModules = () => {};

  // Function to add page-specific modules
  store.addPageModules = (pageModules) => {
    const normalized = normalizeModules(pageModules);
    if (typeof store.addModules === 'function') {
      const { remove = () => {} } = store.addModules(normalized);  // addModules should return an object containing `remove`
      // Store the `remove` method so it can be called later to remove these modules
      store.removePageModules = remove;

      return remove;
    }
    return () => {};
  };

  // If there are initial page modules, preload them into the store
  if (initialPageModules.length > 0) {
    const preloaded = normalizeModules(initialPageModules).map((reduxModule) => {
      const preloadedMap = Object.entries(reduxModule.reducerMap).reduce(
        (acc, [key, reducer]) => {
          acc[key] = (state = initialState[key], action) => reducer(state, action);
          return acc;
        },
        {}
      );
      return { ...reduxModule, reducerMap: preloadedMap };
    });

    store.addPageModules(preloaded);
  }

  return store;
};

export default createStore;
