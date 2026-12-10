'use strict';

import { IrisLog, IrisAppInitializer, AppConfig, IrisAppUtility, IrisAppTenant, IrisAppParsers, IrisTokenHandler } from 'iris-node-common';
import { gmsRouteLogger } from './GMS-Route-Logger'

const express = require('express');
const app = express();
const http = require("http");

app.use(require('body-parser').json())
app.use(require('cookie-parser')())

// Here initializes the app required admin-health & access log content
new IrisAppInitializer(app);

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : { default: obj };
}

const os = require('os');
const Promise = require('bluebird');
const nocache = require('nocache')
app.use(gmsRouteLogger)

let _ClientSupport = require('@ecuf/common/lib/utils/ClientSupport');
let _ClientSupport2 = _interopRequireDefault(_ClientSupport);

// process.send is undefined in nextjs local dev env
//process.send = process.env.NEXTJS_LOCAL_DEV === 'true' ? () => { } : process.send;
process.send = process.send || function() {};

app.use((req, res, next) => {
  if (req.url.indexOf("//sba") !== -1) {
    req.url = req.url.slice(1);
  }
  next();
})

const startServer = function startServer() {
  return new Promise(function (resolve, reject) {
    const portNumber = IrisAppUtility.getHttpPortByEnv();

    // Check whether Node JS v18 + RHEL-8 mode of serverStart enabled
    const rhel8Node18Config = AppConfig.get("rhel8Node18") || {};
    const createServerOptions =
      (rhel8Node18Config.enable && rhel8Node18Config.createServerOptions != null)
        ? rhel8Node18Config.createServerOptions
        : {};
    // Here creates the Server with Node JS v18 options
    const server = http.createServer(createServerOptions, app);

    // listen for errors and throw out if any
    server.on('error', (error) => {
      IrisLog.fatal('RPLUS_APP_START_FAILED', error, {
        msg: 'Unable to start the app',
        PORT: process.env.PORT,
        NODE_APP_INSTANCE: process.env.NODE_APP_INSTANCE,
        NODE_CONFIG_ENV: process.env.NODE_CONFIG_ENV,
        NODE_ENV: process.env.NODE_ENV,
        ENV_REGION: process.env.ENV_REGION,
        rhel8Node18: rhel8Node18Config.enable
      });

      reject(error);
    });

    // listen for app start and print the log with app start info
    server.listen(portNumber, () => {
      IrisLog.info(
        'RPLUS_APP_START_SUCCESS',
        `App listening on port: ${portNumber}`,
        {
          PORT: process.env.PORT,
          NODE_APP_INSTANCE: process.env.NODE_APP_INSTANCE,
          NODE_CONFIG_ENV: process.env.NODE_CONFIG_ENV,
          NODE_ENV: process.env.NODE_ENV,
          ENV_REGION: process.env.ENV_REGION,
          rhel8Node18: rhel8Node18Config.enable
        }
      );
      process.send("ready");
      resolve();
    });

  });
};

/**
 * IRIS App middleware
 */
const initMiddleware = function initMiddleware() {
  return new Promise(function (resolve, reject) {
    new IrisAppTenant(app);
    new IrisAppParsers(app);
    app.use((req, res, next) => {
      nocache();
      req['pages'] = req.path && !req.path.includes('/api');
      next();
    });
  
    // this generates the context id for use with session ipa
    app.use(IrisTokenHandler.middleware());
    resolve();
  });
};

/**
 * Register all Nehpos routing modules
 */

const addModuleRoutes = (prefix, routeModules) => {
  for (const mod in routeModules) {
    const _path = routeModules[mod];
    try {
      const route = require(mod);
      const absPath = prefix + '/api' + _path;

      IrisLog.info('RPLUS_APP_MODULE_ROUTES_00', 'MappingPath' + absPath + ' to ' + mod);

      app.use(absPath, route);
    } catch (e) {
      //fail silently
      IrisLog.error('RPLUS_APP_MODULE_ROUTES_00', `error in module routes-${mod}`, {
        error: e
      });
    }
  }
}

const initNephosRoutingModules = function initNephosRoutingModules() {
  return new Promise(function (resolve, reject) {

    if (AppConfig.get('plugins.nephosRouting.enable')) {
      const prefix = AppConfig.get("plugins.nephosRouting.prefix");
      const portNumber = IrisAppUtility.getHttpPortByEnv();
      _ClientSupport2.default.set(`http://${os.hostname}:${portNumber}${prefix}`);
      addModuleRoutes(prefix, AppConfig.get("plugins.nephosRouting.modules"));
      addModuleRoutes(prefix + "/session", AppConfig.get("plugins.nephosRouting.session-modules"));
      addModuleRoutes(prefix + "/common", AppConfig.get("plugins.nephosRouting.common-modules"));
    }

    resolve();
  });
};

module.exports = () => {
  return initMiddleware()
    .then(initNephosRoutingModules)
    .then(startServer)
}