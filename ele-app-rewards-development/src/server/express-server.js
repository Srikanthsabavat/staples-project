"use strict";

import { IrisAppInitializer, AppConfig, IrisLog, IrisAppTenant, IrisAppParsers, IrisAppUtility, IrisTokenHandler } from "iris-node-common";
import { CookieHandler } from "./cookie-handler";
const express = require("express");
const os = require("os");
const Promise = require("es6-promise");

const app = express();
app.use(require("body-parser").json());
app.use(require("cookie-parser")());
new IrisAppInitializer(app);

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : { default: obj };
}

const _ClientSupport = require("@ecuf/common/lib/utils/ClientSupport");
const _ClientSupport2 = _interopRequireDefault(_ClientSupport);
const http = require("http");

/* ************************************
 * SUBPROGRAM DURING ERROR PAGE 
 * - LOG REFFERER INFORMATION
 * ************************************ */
app.use("/", function (req, res, next) {
  const SUBPROGRAM_ERROR_PAGE_URL = "/grs/rewards/error";
  if (req.path === SUBPROGRAM_ERROR_PAGE_URL && req.query.partner !== undefined) {
    IrisLog.info('[SUBPROGRAM-ERRORPAGE-REFERRER]', `Subprogram Link triggered from referrer : ${req.headers.referrer || req.headers.referer} , PARTNER NAME: ${req.query.partner}`);
  }
  next();
});

app.use((req, res, next) => {
  if (req.path === "/") {
    const oldSend = res.send;
    res.send = (data) => {
      const cookieHandler = new CookieHandler();
      const cookieObject = cookieHandler.getCookieObject();
      for (const key in cookieObject) {
        res.cookie(key, cookieObject[key]);
      }
      oldSend.call(res, data);
    };
  }
  next();
});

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
      IrisLog.fatal('REWARDS_APP_START_FAILED', error, {
        msg: 'Unable to start the app',
        PORT: process.env.PORT,
        NODE_APP_INSTANCE: process.env.NODE_APP_INSTANCE,
        NODE_CONFIG_ENV: process.env.NODE_CONFIG_ENV,
        ENV_REGION: process.env.ENV_REGION,
        rhel8Node18: rhel8Node18Config.enable
      });

      reject(error);
    });

    // listen for app start and print the log with app start info
    server.listen(portNumber, () => {
      IrisLog.info(
        'REWARDS_APP_START_SUCCESS',
        `App listening on port: ${portNumber}`,
        {
          PORT: process.env.PORT,
          NODE_APP_INSTANCE: process.env.NODE_APP_INSTANCE,
          NODE_CONFIG_ENV: process.env.NODE_CONFIG_ENV,
          ENV_REGION: process.env.ENV_REGION,
          rhel8Node18: rhel8Node18Config.enable
        }
      );
      // process.send is undefined in nextjs local dev env and sometimes in Kubernetes Docker:
      process?.send?.("ready");
      resolve();
    });
  });
};

/**
 * IRIS App middleware
 */
const initMiddleware = function initMiddleware() {
  return new Promise(function (resolve) {
    new IrisAppTenant(app);
    new IrisAppParsers(app);
    // this generates the context id for use with session ipa
    app.use((req, res, next) => {
      req["pages"] = req.path && !req.path.includes("/api");
      req["clientJWT_fallback"] = true;

        // Disabling this header for Node JS v18 as we are getting this keepalive from app start-up
      if (!AppConfig.get('rhel8Node18:enable')) {
        res.set('Connection', 'keep-alive');
      }
      next();
    });
    app.use(IrisTokenHandler.middleware());
    resolve();
  });
};

/**
 * Register all Nehpos routing modules
 */
const initNephosRoutingModules = function initNephosRoutingModules() {
  return new Promise(function (resolve) {
    if (AppConfig.get('plugins.nephosRouting.enable')) {
      const prefix = AppConfig.get("plugins.nephosRouting.prefix");
      const portNumber = IrisAppUtility.getHttpPortByEnv();
      _ClientSupport2.default.set(
        `http://${os.hostname}:${portNumber}${prefix}`
      );
      addModuleRoutes(prefix, AppConfig.get("plugins.nephosRouting.modules"));
      addModuleRoutes(prefix + "/session", AppConfig.get("plugins.nephosRouting.session-modules"));
      addModuleRoutes(prefix + "/common", AppConfig.get("plugins.nephosRouting.common-modules"));
    }

    resolve();
  });
};

const addModuleRoutes = (prefix, routeModules) => {
  for (const mod in routeModules) {
    const _path = routeModules[mod];
    try {
      const _mod = require(mod);
      const route = _mod && _mod.__esModule ? _mod.default : _mod;
      const absPath = prefix + '/api' + _path;

      IrisLog.info('REWARDS_APP_MODULE_ROUTES_00', 'MappingPath' + absPath + ' to ' + mod);
      app.use(absPath, route);
    } catch (e) {
      IrisLog.error('REWARDS_APP_MODULE_ROUTES_00', `error in module routes-${mod}`, e);
    }
  }
}

module.exports = () => {
  return initMiddleware()
    .then(initNephosRoutingModules)
    .then(startServer)
}