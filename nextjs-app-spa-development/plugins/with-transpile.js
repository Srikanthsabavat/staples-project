/**
 * Transpile Packages Configuration
 *
 * Centralized list of packages requiring transpilation by Next.js 15+.
 * Uses the built-in `transpilePackages` config option (available since Next.js 13.1).
 *
 * Previous usage via `next-transpile-modules` (plugins/with-transpile-modules.js)
 * was redacted due to redundant identification — the npm package is no longer
 * needed as Next.js provides native transpilation support.
 *
 * @see https://nextjs.org/docs/app/api-reference/next-config-js/transpilePackages
 */

const transpilePackages = [
  // Shell common library
  '@ecuf/common',
  'staples-ui',

  // All UI Clients DOTCOM & SA Combined
  '@ecuf/ars-ui-client',
  '@ecuf/cc-ui-client',
  '@ecuf/hc-ui-client',
  '@ecuf/idm-ui-client',
  '@ecuf/itf-ui-client',
  '@ecuf/lpd-ui-client',
  '@ecuf/orders-ui-client',
  '@ecuf/rewards-ui-client',
  '@ecuf/rplus-ui-client',
  '@ecuf/search-ui-client',
  '@ecuf/user-ui-client',

  // SA Only UI Clients
  '@ecuf/reports-ui-client',
  '@ecuf/specials-ui-client',
  '@ecuf/approvals-ui-client',
  '@ecuf/tpv-ui-client',

  // Cart specific UI Components
  '@euf/cc-ars',
  '@euf/cc-base',
  '@euf/cc-cart',
  '@euf/cc-common',
  '@euf/cc-list',
  '@euf/cc-ui-address',
  '@euf/cc-ui-cart',
  '@euf/cc-ui-common',
  '@euf/cc-ui-list',
  '@euf/cc-ui-payment',

  // All UI Components
  '@euf/cc-ui-components',
  '@euf/ars-ui-components',
  '@euf/ele-comments',
  '@euf/ele-hf',
  '@euf/ele-idm',
  '@euf/ele-loyalty',
  '@euf/ele-order-tile',
  '@euf/ele-project-lpdcomponents',
  '@euf/ele-project-search-components',
  '@euf/ele-ptd-ui',
  '@euf/ele-qna',
  '@euf/ele-quick-order',
  '@euf/ele-review',
  '@euf/ele-tpv',
  '@euf/ele-tpv-ui',
  '@euf/ele-user',
  '@euf/list-ui-components',
  '@euf/orders-ui-components',
];

module.exports = transpilePackages;
