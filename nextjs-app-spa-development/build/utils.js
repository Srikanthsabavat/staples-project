const chalk = require('chalk');
const process = require('process');
const path = require('path');

// Header or Bold Title logs
const infoHeaderLog = msg => console.log(chalk.bold.cyanBright(msg));
const successHeaderLog = msg => console.log(chalk.bold.greenBright(msg));
const warnHeaderLog = (msg, error = '') => {
  console.log(chalk.bold.yellow(`⚠️  ${msg}`));
  console.log(error);
};

// Regular text logs
const infoLog = msg => console.log(chalk.cyan(msg));
const successLog = msg => console.log(chalk.green(msg));
const warnLog = (msg, error = '') => {
  console.log(chalk.yellow(`⚠️  ${msg}`));
  console.log(error);
};
const errorLog = (msg, error = '') => {
  console.log(chalk.bold.redBright(`💀  ${msg}`));
  console.log(error);
};

/**
 * Here determintes tenant and reads package.json for the SPA client modules readiness
 * This SPA client modules obj will have below combination :
 * SA-and-DOTCOM + (DOTCOM-only {if DOTCOM tenant} or  SA-only {if SA tenant})
 * 
 * @returns {Object}
 */
const fetchTenantSpecificUIClientFromPackageJson = () => {
  const packageJsonPath = path.join(process.cwd(), 'package.json');
  const spaUiClientDependencies = require(packageJsonPath)['spaUiClientDependencies'];
  const tenantSpecificDependencies = process.env.NODE_APP_INSTANCE === 'sba' ? 'saOnlyDependencies' : 'dotcomOnlyDependencies';
  return {
    ...spaUiClientDependencies['dotcomAndSaDependencies'],
    ...spaUiClientDependencies[tenantSpecificDependencies]
  };
}

module.exports = {
  infoLog,
  successLog,
  warnLog,
  errorLog,
  successHeaderLog,
  infoHeaderLog,
  warnHeaderLog,
  fetchTenantSpecificUIClientFromPackageJson
};
