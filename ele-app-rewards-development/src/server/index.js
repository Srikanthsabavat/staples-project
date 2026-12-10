const optionalRequire = require('optional-require')(require);
optionalRequire('ignore-styles');

const startServer = () => require('./express-server')();
startServer();