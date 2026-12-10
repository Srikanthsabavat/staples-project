/**
 * Centralized webpack resolve aliases for the SPA shell.
 *
 * Deduplicates third-party libs, maps Electrode→Next.js wrappers, and
 * consolidates pivotal dependencies so every domain client resolves to the
 * root node_modules copy.
 *
 * Usage in next.config.js:
 *   const getModuleAliases = require('./plugins/with-module-aliases');
 *   webpackConfig.resolve.alias = getModuleAliases({ nodeModulesPath, projectDynamic });
 */
const path = require('path');

/**
 * @param {object} opts
 * @param {string} opts.nodeModulesPath  — absolute path to root node_modules
 * @param {string} opts.projectDynamic   — absolute path to dynamic-nextjs-wrapper.js
 * @param {object} [opts.existingAliases] — existing aliases to spread first
 * @returns {object} alias map for webpackConfig.resolve.alias
 */
module.exports = function getModuleAliases({ nodeModulesPath, projectDynamic, existingAliases = {} }) {
  const resolveDep = (depPath) => path.resolve(nodeModulesPath, depPath);

  // We have to allow multiple versions of date-fns for SBA.
  // CC relies on react-datepicker which has a dependency on date-fns 2.0.
  // We can't alias to the older date-fns v1 in the SPA.
  // TODO: remove this once this ticket is completed - https://jiraent.staples.com/browse/ECUF-6469.
  const dateFnsAlias = { 'date-fns': resolveDep('date-fns') };

  return {
    ...existingAliases,

    // ──────────────────────────────────────────────
    // Third-party dedup (use DuplicatesPlugin to audit)
    // ──────────────────────────────────────────────
    ...dateFnsAlias,
    '@babel/runtime': resolveDep('@babel/runtime'),
    '@floating-ui/react': resolveDep('@floating-ui/react'),
    'axios': resolveDep('axios'),
    'aws-sdk': resolveDep('@newrelic/aws-sdk'),
    'cookie': resolveDep('cookie'),
    'create-react-class': resolveDep('create-react-class'),
    'es6-promise': resolveDep('es6-promise'),
    'hoist-non-react-statics': resolveDep('hoist-non-react-statics'),
    'lodash': resolveDep('lodash'),
    'lodash-es': resolveDep('lodash'),
    'next': resolveDep('next'),
    'prop-types': resolveDep('prop-types'),
    'react': resolveDep('react'),
    'react-dom': resolveDep('react-dom'),
    'react-fast-compare': resolveDep('react-fast-compare'),
    'react-global-configuration': resolveDep('react-global-configuration'),
    'react-helmet': resolveDep('react-helmet-async'),
    'react-intl': resolveDep('react-intl'),
    'react-intl-redux': resolveDep('react-intl-redux'),
    'react-redux': resolveDep('react-redux'),
    'redux': resolveDep('redux'),
    'redux-form': resolveDep('redux-form'),
    'redux-thunk': resolveDep('redux-thunk'),
    'regenerator-runtime': resolveDep('regenerator-runtime'),
    'reselect': resolveDep('reselect'),
    'universal-cookie': resolveDep('universal-cookie'),
    'query-string': resolveDep('query-string'),
    // Migrating from bluebird to es6-promise
    'bluebird': resolveDep('es6-promise'),
    'yup': resolveDep('yup'),
    'styled-components': resolveDep('styled-components'),
    'formik': resolveDep('formik'),

    // ──────────────────────────────────────────────
    // Electrode → Next.js wrapper aliases
    // Remove these post-migration.
    // ──────────────────────────────────────────────
    '@ecuf/common/src/components/dynamic': projectDynamic,
    '@ecuf/common/lib/components/dynamic': projectDynamic,
    '@ecuf/common/src/components/dynamic-nextjs': projectDynamic,
    '@ecuf/common/lib/components/dynamic-nextjs': projectDynamic,

    '@ecuf/common/src/components/link': path.resolve('src/components/TestLink.js'),
    '@ecuf/common/lib/components/link': path.resolve('src/components/TestLink.js'),

    '@ecuf/common/lib/components/new-relic': resolveDep('@ecuf/common/src/components/new-relic-nextjs'),
    '@ecuf/common/src/components/new-relic': resolveDep('@ecuf/common/src/components/new-relic-nextjs'),
    '@ecuf/common/lib/router/index': resolveDep('@ecuf/common/src/router/index-nextjs'),
    '@ecuf/common/src/router/index': resolveDep('@ecuf/common/src/router/index-nextjs'),
    '@ecuf/common/lib/router': resolveDep('@ecuf/common/src/router/index-nextjs'),
    '@ecuf/common/src/router': resolveDep('@ecuf/common/src/router/index-nextjs'),
    '@ecuf/common/lib/redux/batch': resolveDep('@ecuf/common/src/redux/batch-nextjs'),
    '@ecuf/common/src/redux/batch': resolveDep('@ecuf/common/src/redux/batch-nextjs'),
    '@ecuf/common/lib/components/head': resolveDep('@ecuf/common/src/components/head-nextjs'),
    '@ecuf/common/src/components/head': resolveDep('@ecuf/common/src/components/head-nextjs'),

    // ──────────────────────────────────────────────
    // Pivotal dependency consolidation
    // ──────────────────────────────────────────────
    '@ecuf/common/lib': resolveDep('@ecuf/common/src'),
    '@ecuf/common/src': resolveDep('@ecuf/common/src'),
    '@ecuf/common': resolveDep('@ecuf/common'),

    '@euf/ele-hf/lib': resolveDep('@euf/ele-hf/src'),
    '@euf/ele-hf/src': resolveDep('@euf/ele-hf/src'),
    '@euf/ele-hf': resolveDep('@euf/ele-hf/src'),
    'staples-ui/src': resolveDep('staples-ui/dist'),
    'staples-ui/dist': resolveDep('staples-ui/dist')
  };
};
