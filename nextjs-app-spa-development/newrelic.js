/**
 * New Relic agent configuration.
 *
 * See lib/config.defaults.js in the agent distribution for a more complete
 * description of configuration variables and their potential values.
 */
const env = process.env.NODE_CONFIG_ENV || process.env.NODE_ENV || 'development';
const tenant = process.env.NODE_APP_INSTANCE;
const isCanaryEnvironment = process.env.DEPLOY_ENV != null && process.env.DEPLOY_ENV === 'CANARY';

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
    key: '9029610cb9656ee602e637883f432667df37da18'
  },
  development: {
    enabled: false,
    key: '47a6cc721f07df45a0159dca1e59e6dee7dc8ddb'
  }
};

const envSpecific = envConfig[env] || envConfig['development'];

let appName;

if (tenant === 'sba') {
  appName = isCanaryEnvironment ? `nextjs-app-spa-${env}-canary-sba` : `nextjs-app-spa-${env}-sba`;
} else {
  appName = isCanaryEnvironment ? `nextjs-app-spa-${env}-canary` : `nextjs-app-spa-${env}`;
}

exports.config = {
  /**
   * Array of application names.
   */
  app_name: [appName],
  /**
   * New Relic license key.
   */
  license_key: envSpecific['key'],
  high_security: true,
  agent_enabled: envSpecific['enabled'],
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
      '^\/health' // eslint-disable-line no-useless-escape
    ]
  }
};
