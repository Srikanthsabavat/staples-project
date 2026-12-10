const config = require('config');

const buildTenant = process.env.NODE_APP_INSTANCE;

const SB_NODE_GC_OPTIONS = config.get('SB_NODE_GC_OPTIONS') || ['--max_old_space_size=1792', '--openssl-legacy-provider', '--max_semi_space_size=32'];
const max_memory_restart_val = buildTenant === 'dotcom' ? '2248M' : '1600M';
const NODE_MEMORY_OPTIONS = buildTenant === 'dotcom' ? ['--max_old_space_size=9216'] : SB_NODE_GC_OPTIONS;

module.exports = {
  apps: [
    {
      name: 'nextjs-app-spa',
      cwd: process.env.ENV_REGION ? '/opt/staples/nodejs/application/' : '/opt/staples/nodejs/nextjs-app-spa/application/current/',
      script: './src/server/index.js',
      env: {
        NODE_ENV: process.env.NODE_ENV,
        NODE_CONFIG_ENV: process.env.NODE_CONFIG_ENV,
        NODE_APP_INSTANCE: buildTenant,
      },
      // By default PM uses NODE_APP_INSTANCE which is also used by node-config
      // https://pm2.keymetrics.io/docs/usage/environment/
      instance_var: 'INSTANCE_ID',
      instances: 0,
      min_uptime: '5s',
      max_restarts: 20,
      max_memory_restart: max_memory_restart_val,
      kill_timeout: '20000',
      wait_ready: true,
      watch: false,
      merge_logs: false,
      exec_mode: 'cluster',
      autorestart: true,
      error_file: '/var/log/nodejs/nextjs-app-spa/error.log',
      out_file: '/var/log/nodejs/nextjs-app-spa/out.log',
      node_args: [...NODE_MEMORY_OPTIONS, '--max-http-header-size=80000']
    }
  ]
};
