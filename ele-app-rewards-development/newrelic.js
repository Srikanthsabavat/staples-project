/**
 * New Relic agent configuration.
 *
 * See lib/config.defaults.js in the agent distribution for a more complete
 * description of configuration variables and their potential values.
 */
let env = process.env.NODE_CONFIG_ENV || 'development';
const os = require('os');

const hostname = os.hostname().split('.');
const isCanary = hostname.length > 0 && hostname[0] === 'lagdpnasv125';
const isSbaCanary = hostname.length > 0 && hostname[0] === 'lagdpnasv165';
const envConfig = {
  production: {
    enabled: true,
    key: 'c688c96e9374a5055bba1edeb1d0fb2e3ebc6320'
  },
  prod: {
    enabled: true,
    key: 'c688c96e9374a5055bba1edeb1d0fb2e3ebc6320'
  },
  performance: {
    enabled: true,
    key: '47a6cc721f07df45a0159dca1e59e6dee7dc8ddb'
  },
  perf: {
    enabled: true,
    key: '47a6cc721f07df45a0159dca1e59e6dee7dc8ddb'
  },
  qa: {
    enabled: false,
    key: '01c31d71a2c449b1676c29ccd45f426e010ffe14'
  },
  development: {
    enabled: false,
    key: '01c31d71a2c449b1676c29ccd45f426e010ffe14'
  }
};

var envSpecific = envConfig[env] || envConfig['development'];
if (isCanary) {
  env = 'canary';
}
if (isSbaCanary) {
  env = 'sbaCanary';
}
exports.config = {
  /**
   * Array of application names.
   */
  app_name: [`ele-app-rewards-${env}`],
  /**
   * New Relic license key.
   */
  license_key: envSpecific['key'],
  high_security: true,
  agent_enabled: process.env.NODE_CONFIG_ENV === 'perf' || process.env.NODE_CONFIG_ENV === 'production' || process.env.NODE_CONFIG_ENV === 'prod',
  logging: {
    enabled: false,
    level: 'info'
  },
  error_collector: {
    enabled: true
  },
  distributed_tracing: {
    enabled: true
  },
  capture_params: true,
  rules: {
    ignore: [
      '^\/health'
    ]
  }
};
