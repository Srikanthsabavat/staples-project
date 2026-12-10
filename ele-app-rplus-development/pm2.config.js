module.exports = {
  apps: [{
    name: 'euf-app-rplus',
    cwd: process.env.ENV_REGION
            ? '/opt/staples/nodejs/application/'
            : '/opt/staples/nodejs/ele-app-rplus/application/current/',
    script: './lib/server/index.js',
    env: {
      "NODE_CONFIG_ENV": process.env.NODE_CONFIG_ENV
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
    error_file: '/var/log/nodejs/euf-app-rplus/error.log',
    out_file: '/var/log/nodejs/euf-app-rplus/out.log',
    node_args: '--max-http-header-size=32768'

  }]
}
