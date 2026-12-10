// IMPORTANT: This file is not to be exposed to the client.
// To expose pieces of configuration to the client:
// Define those fields in this config folder. Then add them to `next.config.js` under 'publicRuntimeConfig'.

// Default config for SBA that's different from dotcom
module.exports = {
  // ------ Start Runtime Configuration -----
  // This is used for _app -> head -> meta tag to name staples application (QA version app ID)
  appleItunesAppId: null,

  // This is used by the router to determine external links.
  defaultDomain: 'staplesadvantage.com',

  // This is Used for redirects.
  fullHostName: 'http://localhost.staplesadvantage.com:3000',

  // This controls how long a user session lasts before triggering a full page reload
  // Set to 30 minutes.
  spaRefreshTimeoutInSeconds: 30 * 60,
  // ----- End Runtime Configuration ------

  // Package.json field for defining location of client routes file
  routesPathKey: 'routesPathSBA',

  // ------ Start of UI-Clients + Proxy Server Configuration ------
  domainServers: [
    {
      name: 'lpd-ui-client',
      uiClientRef: '@ecuf/lpd-ui-client',
      apiPrefix: ['ele-lpd/api'],
      hostName: 'http://localhost.staplesadvantage.com:3001'
    },
    {
      name: 'search-ui-client',
      uiClientRef: '@ecuf/search-ui-client',
      apiPrefix: ['sbaSearch/api'],
      hostName: 'http://localhost.staplesadvantage.com:3002'
    },
    {
      name: 'idm-ui-client',
      uiClientRef: '@ecuf/idm-ui-client',
      apiPrefix: ['idm/api'],
      hostName: 'http://localhost.staplesadvantage.com:3003'
    },
    {
      name: 'orders-ui-client',
      uiClientRef: '@ecuf/orders-ui-client',
      apiPrefix: ['sdc/ptd/api'],
      hostName: 'http://localhost.staplesadvantage.com:3004'
    },
    {
      name: 'approvals-ui-client',
      uiClientRef: '@ecuf/approvals-ui-client',
      apiPrefix: ['gap'],
      hostName: 'http://localhost.staplesadvantage.com:3005'
    },
    {
      name: 'reports-ui-client',
      uiClientRef: '@ecuf/reports-ui-client',
      apiPrefix: ['reports/api'],
      hostName: 'http://localhost.staplesadvantage.com:3006'
    },
    {
      name: 'tpv-ui-client',
      uiClientRef: '@ecuf/tpv-ui-client',
      apiPrefix: ['tpv/api'],
      hostName: 'http://localhost.staplesadvantage.com:3007'
    },
    {
      name: 'user-ui-client',
      uiClientRef: '@ecuf/user-ui-client',
      apiPrefix: ['gus/api'],
      hostName: 'http://localhost.staplesadvantage.com:3008'
    },
    {
      name: 'specials-ui-client',
      uiClientRef: '@ecuf/specials-ui-client',
      apiPrefix: ['specials/api'],
      hostName: 'http://localhost.staplesadvantage.com:3009'
    },
    {
      name: 'cc-ui-client',
      uiClientRef: '@ecuf/cc-ui-client',
      apiPrefix: ['cc/api'],
      hostName: 'http://localhost.staplesadvantage.com:3010'
    },
    {
      name: 'hc-ui-client',
      uiClientRef: '@ecuf/hc-ui-client',
      apiPrefix: ['hc/api'],
      hostName: 'http://localhost.staplesadvantage.com:3011'
    },
    {
      name: 'rplus-ui-client',
      uiClientRef: '@ecuf/rplus-ui-client',
      apiPrefix: ['rplus/api'],
      hostName: 'http://localhost.staplesadvantage.com:3012'
    },
    {
      name: 'itf-ui-client',
      uiClientRef: '@ecuf/itf-ui-client',
      apiPrefix: ['sba-itfux'],
      hostName: 'http://localhost:3013'
    },
    {
      name: 'ars-ui-client',
      uiClientRef: '@ecuf/ars-ui-client',
      apiPrefix: ['cc/api'],
      hostName: 'http://localhost:3014'
    },
    {
      name: 'list-ui-client',
      uiClientRef: '@ecuf/list-ui-client',
      apiPrefix: ['cc/api'],
      hostName: 'http://localhost.staplesadvantage.com:3015'
    }
  ]
  // ------ End of UI Clients + Proxy Server Configuration ---------
};
