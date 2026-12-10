
"use strict";
const _irisNodeCommon = require("iris-node-common");
const CookieHandler = require("./cookie-handler");
const express = require("express");
const bodyParser = require('body-parser');
const os = require("os");
const _ = require("lodash");
const Promise = require("es6-promise");
const iden = require('iris-node-common/build/app/common/utilities/identity');

const AppConfig = _irisNodeCommon.AppConfig;
const IrisLog = _irisNodeCommon.IrisLog;
const IrisAppTenant = _irisNodeCommon.IrisAppTenant;
const IrisAppParsers = _irisNodeCommon.IrisAppParsers;
const IrisAppUtility = _irisNodeCommon.IrisAppUtility;
const IrisTokenHandler = _irisNodeCommon.IrisTokenHandler;


const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(require("cookie-parser")());

new _irisNodeCommon.IrisAppInitializer(app);


function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : { default: obj };
}

const _ClientSupport = require("@ecuf/common/lib/utils/ClientSupport");
const _ClientSupport2 = _interopRequireDefault(_ClientSupport);


// process.send is undefined in nextjs local dev env
process.send = process.env.NEXTJS_LOCAL_DEV === 'true' ? () => { } : process.send;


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
    if (process.env.NODE_ENV !== 'PROD' || process.env.NODE_ENV !== 'production') {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
    }
    const portNumber = IrisAppUtility.getHttpPortByEnv();
    app.listen(portNumber, function (err) {
      if (err) {
        reject(err);
      } else {
        IrisLog.info('REWARDS_APP_START', `Application started & listening on port: ${portNumber}`);
        resolve();
      }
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
      req.headers['X-stpl-feature'] = 'SLP';
      // res.set('Connection', 'keep-alive');
      res.set(_.pick(req.headers, AppConfig.get("allowHeaders:incoming")))
      next();
    });
    app.use(IrisTokenHandler.updateMiddlewareModifyData());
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
      const route = require(mod);
      const absPath = prefix + '/api' + _path;

      IrisLog.info('REWARDS_APP_MODULE_ROUTES_00', 'MappingPath' + absPath + ' to ' + mod);
      app.use(absPath, route);
    } catch (e) {
      IrisLog.error('REWARDS_APP_MODULE_ROUTES_00', `error in module routes-${mod}`, {
        error: e
      });
    }
  }
}

module.exports = () => {
  console.log('==================>')
  return initMiddleware()
    .then(initNephosRoutingModules)
    .then(startServer)
}







//======================================
// // server.js
// const express = require('express');
// const cookieParser = require('cookie-parser');
// const app = express();
// const port = 3010;
// const router = require('./node_modules/@euf/ele-loyalty/lib/router/slp-offers-route');
// const _ = require("lodash");
// const _irisNodeCommon = require("iris-node-common");

// app.use(cookieParser());
// app.use(router);
// new _irisNodeCommon.IrisAppInitializer(app);

// app.use("/", (req, res, next) => {
//   let smsessionId = _.get(req, "cookies.SMSESSION");
//   if (!smsessionId) {
//     res.cookie("SMSESSION", smsessionId); // session cookie
//   }
//   next();
// });

// new _irisNodeCommon.IrisAppTenant(app);
// new _irisNodeCommon.IrisAppParsers(app);
// // this generates the context id for use with session ipa
// app.use((req, res, next) => {
//   req["pages"] = req.path && !req.path.includes("/api");
//   req["clientJWT_fallback"] = true;
//   res.set('Connection', 'keep-alive');
//   next();
// });
// app.use(_irisNodeCommon.IrisTokenHandler.middleware());


// // Set up your Express server and middleware here
// const portNumber = _irisNodeCommon.IrisAppUtility.getHttpPortByEnv();
// app.listen(portNumber, () => {
//   console.log(`Express server listening on port ${portNumber}`);
// });


//====================