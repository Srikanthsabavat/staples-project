// IMPORTANT: This file is not to be exposed to the client.
// To expose pieces of configuration to the client:
// Define those fields in this config folder. Then add them to `next.config.js` under 'publicRuntimeConfig'.
const path = require('path');

module.exports = {
  // ------ Start Runtime Configuration -----
  // This is used by the router to determine external links.
  defaultDomain: 'staples.com',

  // This is Used for redirects.
  fullHostName: 'http://localhost.staples.com:3000',

  // This controls how long a user session lasts before triggering a full page reload
  // Set to 30 minutes.
  spaRefreshTimeoutInSeconds: 30 * 60,

  // disable caching of static assets for lower/local envs
  // fallthrough will give us more control over which requests are eventually passed
  // to the nextHandler - we can protect it from bad/unfulfillable static asset reqs.
  staticAssetEndpointOptions: {
    maxAge: 0,
    fallthrough: true
  },

  idmConfig: {},

  // CC pages required NUDATA base URL for window.BASE_URL
  // Added in this default.js for the build time support as default value and
  // env specific URL will be passed to the app with the config.serverRuntimeConfig
  ccConfig: {
    nudataConfigurations: {
      CHECKOUT_NUDATA_BASEURL: 'https://nd.staples.com/2.2/w/w-399769/sync/js/'
    }
  },

  // ----- End Runtime Configuration ------

  // ------ Start Build Configuration ---------
  // Package.json field for defining location of client routes file
  // This default is for dotcom
  routesPathKey: 'routesPathCOM',

  // This is used to create the generated routes file.
  // This file must be in .gitignore.
  routesFilePath: path.resolve(__dirname, '../src/generated-routes.json'),
  // This is the location of the `pages/` directory NextJS uses for routing.
  pagesDirectory: path.resolve(__dirname, '../src/pages'),
  // These are files and folders that should not be deleted or overwritten within the pages
  // directory. Folders have no extensions and files have extensions.
  pagesDirectoryExceptions: [
    'api',
    '404.js',
    '_app.js',
    '_document.js',
    '_error.js'
  ],

  botUserAgents: [
    'googlebot',
    'google-structured-data-testing-tool',
    'bingbot',
    'linkedinbot',
    'mediapartners-google'
  ],
  // ------ End Build Configuration -------

  // ------ Start of UI-Clients + Proxy Server Configuration ------

  domainServers: [
    {
      name: 'lpd-ui-client',
      uiClientRef: '@ecuf/lpd-ui-client',
      apiPrefix: ['ele-lpd/api'],
      hostName: 'http://localhost.staples.com:3001'
    },
    {
      name: 'search-ui-client',
      uiClientRef: '@ecuf/search-ui-client',
      apiPrefix: ['searchux/api'],
      hostName: 'http://localhost.staples.com:3002'
    },
    {
      name: 'itf-ui-client',
      uiClientRef: '@ecuf/itf-ui-client',
      apiPrefix: ['itfux/itf'],
      hostName: 'http://localhost.staples.com:3003'
    },
    {
      name: 'idm-ui-client',
      uiClientRef: '@ecuf/idm-ui-client',
      apiPrefix: ['idm/api'],
      hostName: 'http://localhost.staples.com:3004'
    },
    {
      name: 'hc-ui-client',
      uiClientRef: '@ecuf/hc-ui-client',
      apiPrefix: ['hc/api'],
      hostName: 'http://localhost.staples.com:3005'
    },
    {
      name: 'user-ui-client',
      uiClientRef: '@ecuf/user-ui-client',
      apiPrefix: ['gus/api'],
      hostName: 'http://localhost.staples.com:3006'
    },
    {
      name: 'cc-ui-client',
      uiClientRef: '@ecuf/cc-ui-client',
      apiPrefix: ['cc/api'],
      hostName: 'http://localhost.staples.com:3007'
    },
    {
      name: 'rplus-ui-client',
      uiClientRef: '@ecuf/rplus-ui-client',
      apiPrefix: ['rplus/api'],
      hostName: 'http://localhost.staples.com:3008'
    },
    {
      name: 'orders-ui-client',
      uiClientRef: '@ecuf/orders-ui-client',
      apiPrefix: ['sdc/ptd/api'],
      hostName: 'http://localhost.staples.com:3009'
    },
    {
      name: 'rewards-ui-client',
      uiClientRef: '@ecuf/rewards-ui-client',
      apiPrefix: ['rewards/api'],
      hostName: 'http://localhost.staples.com:3010'
    },
    {
      name: 'ars-ui-client',
      uiClientRef: '@ecuf/ars-ui-client',
      apiPrefix: ['cc/api'],
      hostName: 'http://localhost.staples.com:3011'
    },
    {
      name: 'list-ui-client',
      uiClientRef: '@ecuf/list-ui-client',
      apiPrefix: ['cc/api'],
      hostName: 'http://localhost.staples.com:3012'
    }
  ]
  // ------ End of UI Clients + Proxy Server Configuration ---------
};
