/* eslint-disable no-console */
const path = require('path');
const fs = require('fs');
const { infoLog } = require('../utils');

// TODO: Remove after adding sideEffects array to ele-app-cc and ele-app-rplus package.json
const blockedDomains = new Set([]);
infoLog('Adding sideEffects:false to all Staples EComm UI/Client-side packages');

const addSideEffectProperty = (filePath) => {
  let pkgJson = require(`${filePath}/package.json`);
  // not a blocked domain and sideEffects is either false or falsey
  // won't overwrite sideEffects true or array of file paths
  if (!blockedDomains.has(pkgJson.name) && !pkgJson.sideEffects) {
    pkgJson = {
      ...pkgJson,
      sideEffects: false
    };

    infoLog(`Adding sideEffects:false --> ${filePath}/package.json`);

    fs.writeFileSync(`${filePath}/package.json`, JSON.stringify(pkgJson, null, 2));
  }

  if (fs.existsSync(`${filePath}/node_modules/@euf`)) {
    const dirs = fs.readdirSync(`${filePath}/node_modules/@euf`);
    dirs.forEach((d) => {
      addSideEffectProperty(path.resolve(__dirname, '../../node_modules', `${filePath}/node_modules/@euf`, d));
    });
  }
  if (fs.existsSync(`${filePath}/node_modules/@ecuf`)) {
    const dirs = fs.readdirSync(`${filePath}/node_modules/@ecuf`);
    dirs.forEach((d) => {
      addSideEffectProperty(path.resolve(__dirname, '../../node_modules', `${filePath}/node_modules/@ecuf`, d));
    });
  }
};

addSideEffectProperty(path.resolve(__dirname, '../../'));
addSideEffectProperty(path.resolve(__dirname, '../../node_modules/staples-ui'));
