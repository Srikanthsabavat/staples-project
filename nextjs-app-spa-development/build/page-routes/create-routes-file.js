/* eslint-disable no-console */
const fs = require('fs');
const { errorLog, infoLog, infoHeaderLog, successLog } = require('../utils');

const generateFileContent = (routes) => JSON.stringify(routes, null, 2);

module.exports = (routes, routesFilePath) => {
  infoHeaderLog('Creating routes file... \n');

  try {
    const fileContent = generateFileContent(routes);

    // Remove previously generated routes file
    if (fs.existsSync(routesFilePath)) {
      fs.unlinkSync(routesFilePath);
    }

    // Create the new file
    fs.writeFileSync(routesFilePath, fileContent);
    successLog(fileContent, `\nCreated ${routesFilePath}\n`);
  } catch (error) {
    errorLog(`Error creating routes file at ${routesFilePath}\n\n`, error, '\n');
    process.exit(1);
  }
};
