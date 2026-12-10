module.exports = {
  apps: [{
    name: 'ele-app-rewards',
    cwd: process.env.ENV_REGION
            ? '/opt/staples/nodejs/application/'
            : '/opt/staples/nodejs/ele-app-rewards/application/current/',
    script: './lib/server/index.js',
    env: {
      'NODE_CONFIG_ENV': process.env.NODE_CONFIG_ENV
    },
    instances: 0,
    min_uptime: '5s',
    max_restarts: 20,
    kill_timeout: '15000',
    wait_ready: true,
    watch: false,
    merge_logs: false,
    exec_mode: 'cluster',
    autorestart: true,
    error_file: '/var/log/nodejs/ele-app-rewards/error.log',
    out_file: '/var/log/nodejs/ele-app-rewards/out.log',
    node_args: ['--max_old_space_size=8192', '--max-http-header-size=80000']
  }]
};