'use strict';
const Path = require('path');
const fs = require('fs');
/**
 * don't add additional functions<br>
 * this file contains localization (i18n) definitions only
 */

function getConfig (locale) {
  const filePath = Path.resolve(`${process.env.APP_SRC_DIR}`, `../config/i18n/${locale}.json`);
  let config = {};
  if (fs.existsSync(filePath)) {
    config = require(filePath);
  }
  return config;
}


function isUS (locale) {
  const loc = locale || 'en_US';
  return (/US$/i).test(loc);
}

function isCanada (locale) {
  const loc = locale || 'en_US';
  return (/CA$/i).test(loc);
}

export default {
  getConfig,
  isUS,
  isCanada
};
