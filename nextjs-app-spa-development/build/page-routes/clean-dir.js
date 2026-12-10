/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const { infoHeaderLog, errorLog } = require('../utils');

module.exports = (dir, fileWhitelist) => {
  try {
    const whitelistSet = new Set(fileWhitelist);
    const files = fs.readdirSync(dir).filter((file) => !whitelistSet.has(file));

    if (files.length > 0) {
      infoHeaderLog(`Cleaning ${dir}... \n`);

      files.forEach((file) => {
        const filePath = path.resolve(dir, file);
        fs.unlinkSync(filePath);
      });
    }


  } catch (error) {
    errorLog(`Error cleaning ${dir}\n\n`, error, '\n');
    process.exit(1);
  }
};
