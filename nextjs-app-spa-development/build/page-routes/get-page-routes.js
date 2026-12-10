/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { createRequire } = require('module');
const { paramCase } = require('param-case');
const {
  warnLog, 
  fetchTenantSpecificUIClientFromPackageJson 
} = require('../utils');
const { rewriteSpecifiersIfNeeded } = require('./helper');

/**
 * This function retrieves the page routes from the Next-JS App SPA installed domain clients.
 * It reads the package.json of each domain client to find the path to the
 * nextjs-routes.js file, which contains the route definitions.
 * 
 * @param {string} routesPathKey 
 * @returns {Promise<Array>}
 */
module.exports = async (routesPathKey) => {
  const isNode22Plus = parseInt(process.versions.node.split('.')[0], 10) >= 22;

  const uiClientModules = Object.keys(fetchTenantSpecificUIClientFromPackageJson());
  // TODO: Remove when all domains have migrated to routesPathCOM
  let fallbackRoutesPathKey;

  if (process.env.NODE_APP_INSTANCE !== 'sba') {
    fallbackRoutesPathKey = 'routesPath';
  }

  const accum = [];

  for (const eachUiClient of uiClientModules) {
    const modulePath = path.join(__dirname, '../../node_modules', eachUiClient);
    const pkgJsonPath = path.join(modulePath, 'package.json');
    const domainUiClientName = eachUiClient.split('/')[1];

    let routesPath;

    try {
      const raw = fs.readFileSync(pkgJsonPath, 'utf8');
      const pkgJson = JSON.parse(raw);

      routesPath = pkgJson[routesPathKey];

      if (!routesPath && fallbackRoutesPathKey) {
        routesPath = pkgJson[fallbackRoutesPathKey];
      }

      if (!routesPath) {
        warnLog(
          `The routesPath property is not configured in ${eachUiClient} package.json. Pages ` +
          'cannot be built for this domain without this property.'
        );
        continue;
      }
    } catch (error) {
      warnLog(
        `Could not find ${pkgJsonPath}. You might be missing/skipped the ${eachUiClient} dependency.`
      );
      continue;
    }

    // Path to domains nextjs-routes.js config.
    const nextJsRoutesPath = path.join(modulePath, routesPath);

    // Handle potential ESM import/export.
    let imported;

    if (isNode22Plus) {
      try {
        imported = await import(pathToFileURL(nextJsRoutesPath).href);
      } catch (err) {
        try {
          const rewritten = rewriteSpecifiersIfNeeded(nextJsRoutesPath);
          imported = await import(pathToFileURL(rewritten).href);
        } catch (err2) {
          try {
            const req = createRequire(pathToFileURL(nextJsRoutesPath).href);
            imported = req(nextJsRoutesPath);
          } catch (err3) {
            warnLog(`Error importing routes for ${eachUiClient} at ${nextJsRoutesPath}: ${err3.message}`);
            continue;
          }
        }
      }
    } else {
      try {
        imported = require('esm')(module)(nextJsRoutesPath);
      } catch (err) {
        warnLog(`Error importing routes for ${eachUiClient} at ${nextJsRoutesPath}: ${err.message}`);
        continue;
      }
    }

    const domainRoutes = imported.default ?? imported;
    if (!domainRoutes) {
      warnLog(`Error finding routes file for ${eachUiClient} at ${nextJsRoutesPath}.`);
      continue;
    }

    domainRoutes.forEach((routeInfo) => {
      accum.push({
        ...routeInfo,
        name: paramCase(routeInfo.name || ''),
        domainName: domainUiClientName
      });
    });
  }

  return accum;
};
