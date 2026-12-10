const os = require('os');
const defaultListenPort = 3000;

const portFromEnv = () => {
  const nodeEnv = process.env.NODE_CONFIG_ENV;
  const defaultPort = parseInt(process.env.PORT, 10) || defaultListenPort;
  /* istanbul ignore next */
  return !nodeEnv.includes('azure') && os.hostname().includes('wbv') ? 8801 : defaultPort;
};


module.exports = {
  "plugins": {

    "inert": {
      "enable": true
    },
    'nephosRouting': {
      'enable': true,
      'prefix': '/rplus',
      'modules': {
        // 'gp-api-tier-a-user-proxy/build/app/router': '/userProxy',
        // '@euf/client-service-analytics/lib/router/analytics-router': '/analyticsProxy',
        '@euf/client-service-item/lib/router/item-router': '/itemProxy',
        '@euf/client-service-product-tile/lib/router/product-tile-router': '/productTileProxy',
        // '@euf/client-service-content/lib/router/content-router': '/contentProxy',
        '@euf/client-service-lpd/lib/router/lpd-router': '/sparxProxy',
        '../../build/src/server/api/gms/router': '/gms',
        '../../build/src/server/api/gms/Clientrouter': '/client',
        '../../build/src/server/api/quarterlySavings/router': '/quarterlySavings',
        '../../build/src/server/api/contentService/router': '/contentService',
        '../../build/src/server/api/sbaBenefits/router': '/sbaBenefits',
        '../../build/src/server/api/customPick/router': '/customPick',
        '../../build/src/server/api/loyalty/router': '/loyalty',
        				// For LPD requests [P2DTEAM-49924]:
				'@euf/client-service-approvals/dist/api/gcc/router': '/approvalsProxy'
      },
      'session-modules': {
        '../../build/src/server/api/sbaBenefits/router': '/sbaBenefits',
        '../../build/src/server/api/customPick/router': '/customPick',
        '../../build/src/server/api/loyalty/router': '/loyalty',
        '../../build/src/server/api/gms/Clientrouter': '/client',
        '../../build/src/server/api/gms/router': '/gms',
        '@euf/client-service-product-tile/lib/router/product-tile-router': '/productTileProxy',
        '../../build/src/server/api/quarterlySavings/router': '/quarterlySavings',
      },
      'common-modules': {
        // 'gp-api-tier-a-user-proxy/build/app/router': '/userProxy',
        // '@euf/client-service-analytics/lib/router/analytics-router': '/analyticsProxy',
        '@euf/client-service-item/lib/router/item-router': '/itemProxy',
        '@euf/client-service-lpd/lib/router/lpd-router': '/sparxProxy',
        '../../build/src/server/api/gms/Clientrouter': '/client',
        '../../build/src/server/api/contentService/router': '/contentService',
        				// For LPD requests [P2DTEAM-49924]:
				'@euf/client-service-approvals/dist/api/gcc/router': '/approvalsProxy'
      }
    },
    "server/plugins/pwa": {
      "module": "./{{env.APP_SRC_DIR}}/server/plugins/pwa"
    },
  },

  "connections": {
    "default": {
      "host": process.env.HOST,
      "address": process.env.HOST_IP || "0.0.0.0",
      "port": portFromEnv(),
      "routes": {
        "cors": false
      },
      "state": {
        "ignoreErrors": true
      }
    }
  }
};
