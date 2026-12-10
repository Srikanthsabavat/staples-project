/* eslint-disable */
"use strict";

/* eslint-disable global-require */
const optionalRequire = require('optional-require')(require);
optionalRequire('ignore-styles');

const startServer = () => require('./express-server')();
startServer();