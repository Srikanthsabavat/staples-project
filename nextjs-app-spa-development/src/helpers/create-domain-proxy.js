/* eslint-disable no-console */
const config = require('config');
const process = require('process');
const { createProxyMiddleware } = require('http-proxy-middleware');

const domainServers = config.get('domainServers') || [];
const { NODE_ENV, APP_ENV, NODE_APP_INSTANCE = 'dotcom', NODE_CONFIG_ENV, ENV_REGION } = process.env;

/**
 * 'host' is most relevant when running SBA locally. The
 * sba vs. dotcom logic in the backend services often forks based on the
 * domain/host of the request object.
 *
 * You will need to add a new entry (localhost.staplesadvantage.com)
 * to your host file's local ip address.
 *
 * ex. 127.0.0.1 localhost localhost.staplesadvantage.com
 *
 * I recommend using a host file manager app like helm so you won't have to
 * manually edit your host file.
 *
 * https://apps.apple.com/us/app/helm-hosts-file-manager/id1099472017?mt=12
 */
const isSBATenant = NODE_APP_INSTANCE === 'sba';
console.log(`Creating domain proxies with >> NODE_ENV=${NODE_ENV}, NODE_APP_INSTANCE=${NODE_APP_INSTANCE}, NODE_CONFIG_ENV=${NODE_CONFIG_ENV}, APP_ENV=${APP_ENV}, ENV_REGION=${ENV_REGION}`);

module.exports = (server) => {
  const proxyTable = domainServers.map(({ apiPrefix, hostName }) => {
    const prefixes = Array.isArray(apiPrefix) ? apiPrefix : [apiPrefix];
    prefixes.forEach((eachPrefix) => {
      server.use(`/${eachPrefix}`, createProxyMiddleware({
        target: `${hostName}/${eachPrefix}`,
        changeOrigin: true,
        logger: console
      }));
    });
    return {
      Prefixes: Array.isArray(apiPrefix) ? apiPrefix.join(', ') : apiPrefix,
      'Proxied Hosts': hostName
    };
  });

  console.table(proxyTable);

  server.use('/sbd', createProxyMiddleware({
    target: isSBATenant ? 'https://qe102.staplesadvantage.com/sbd' : 'https://qe101.staples.com/sbd',
    changeOrigin: true,
    secure: false
  }));
};
