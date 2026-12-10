/**
 * New Relic agent configuration.
 *
 * See lib/config.defaults.js in the agent distribution for a more complete
 * description of configuration variables and their potential values.
 */

'use strict';

var env = process.env.NODE_CONFIG_ENV || 'development';
var os = require('os');

// only enable the agent if we are on a zephyr host, having a hostname ending in xyz.staples.com (i.e. larkdnasv105.staples.com)
var hostname = os.hostname().split('.');
var agent_enabled =  hostname.length > 1 && hostname[1] === 'staples' && hostname[2] === 'com';

console.log('Newrelic agent enabled: ' + agent_enabled);

var envConfig = {
  prod: {
    enabled: true,
    key: 'c688c96e9374a5055bba1edeb1d0fb2e3ebc6320',
    name: 'PROD-ele-app-rplus'
  },
  production: {
    enabled: true,
    key: 'c688c96e9374a5055bba1edeb1d0fb2e3ebc6320',
    name: 'PROD-ele-app-rplus'
  },
  perf: {
    enabled: true,
    key: '47a6cc721f07df45a0159dca1e59e6dee7dc8ddb',
    name: 'PERF-ele-app-rplus'
  },
  qa: {
    enabled: false,
    key: '9029610cb9656ee602e637883f432667df37da18',
    name: 'QA-ele-app-rplus'
  },
  default: {
    enabled: false,
    key: '9029610cb9656ee602e637883f432667df37da18',
    name: 'Default-ele-app-rplus'
  }
};

console.log('Newrelic agent enabled: ${agent_enabled}');

var envSpecific = envConfig[env] || envConfig['default'];

exports.config = {
  app_name: envSpecific['name'],
  license_key: envSpecific['key'],
  high_security: true,
  agent_enabled: agent_enabled && envSpecific['enabled'],
  logging: {
    level: 'info'
  },
  distributed_tracing: {
    enabled: true
  },
  error_collector: {
    enabled: agent_enabled
  },
  capture_params: agent_enabled,
  rules: {
    ignore: [
      '^\/health'
    ]
  }
};
