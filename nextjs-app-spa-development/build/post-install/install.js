const { spawn } = require('child_process');
const { infoLog, successLog, warnLog, fetchTenantSpecificUIClientFromPackageJson } = require('../utils.js');
const process = require('process');
const path = require('path');
const { checkWorkspaceAndNodeModules } = require('./workspace-check');

const npmLogLevel = process.env.npm_config_loglevel || 'info';

/**
 * Defined chunk size for npm install command.
 * This is to avoid hitting the npm install command's max argument length limit.
 * Each batch will have a maximum of chunkSize" UI client dependencies.
 */
const chunkSize = 14;
const batches = [];

/**
 * The util method to install a batch of UI client dependencies.
 *
 * @param {*} batch
 * @returns
 */
function installBatch(batch) {
  return new Promise((resolve, reject) => {
    const npmInstallArgs = [
      'install',
      '--no-audit',
      '--no-fund',
      '--legacy-peer-deps',
      `--loglevel=${npmLogLevel}`,
      ...batch
    ];
    const installProcess = spawn('npm', npmInstallArgs, { stdio: 'inherit', shell: true });

    installProcess.on('exit', (code) => {
      if (code !== 0) {
        // TODO: Show the batch list for error details
        warnLog(`Process exited with code: ${code}`);
        reject(new Error(`Installation failed with code: ${code}`));
        process.exit(code);
      } else {
        successLog(`Process exited successfully with code: ${code}`);
        resolve();
      }
    });

    installProcess.on('error', (error) => {
      warnLog('Error installing domain repos', error);
      installProcess.kill('SIGTERM');
      reject(error);

      process.exit(1);
    });
  });
}

/**
 * The util method to install all batches of UI client dependencies "in loop".
 */
async function installAllBatches() {
  for (const batch of batches) {
    await installBatch(batch);
  }
}

/**
 * Next JS App's UI Client reference object. This is used to install the
 * UI Client modules from the package.json.
 *
 * @param UI_Client_Module
 * @param Package_Version
 * @param Installed_Version
 * @constructor
 */
function DomainUIClient(UI_Client_Module, Package_Version, Installed_Version) {
  this.UI_Client_Module = UI_Client_Module;
  this.Package_Version = Package_Version;
  this.Installed_Version = Installed_Version;
}

infoLog('Installing the following package.json defined UI clients:');
const UIClientDependencies = fetchTenantSpecificUIClientFromPackageJson();
infoLog(JSON.stringify(UIClientDependencies, null, 2));

const UIClientInstallList = [];
const UIClientAndVersionsList = [];
const resolvedTable = [];
const domainUiClients = Object.keys(UIClientDependencies);

// If no UI client dependencies are found, exit early
if (domainUiClients.length === 0) {
  warnLog('\nNo UI client dependencies found in package.json. Skipping **post** installation.\n');
  process.exit(0);
}

// Check if the node_modules directory exists
const nodeModulesDir = path.join(process.cwd(), 'node_modules');

// Check which UI client modules are installed via workspace-modules (symlinked) and which are installed in node_modules
const workspaceCheckResults = checkWorkspaceAndNodeModules(domainUiClients, nodeModulesDir);

// Log the workspace and node_modules installation status
infoLog('\nUI Client installation status:');
Object.entries(UIClientDependencies).forEach(([name, version]) => {
  const { isWorkspaceInstalled, nodeModulesVersion, workspaceTarget } = workspaceCheckResults[name];
  if (isWorkspaceInstalled) {
    infoLog(`- ${name}@${nodeModulesVersion} is symlinked from ${workspaceTarget}`);
    resolvedTable.push(new DomainUIClient(name, version, nodeModulesVersion));
  } else {
    UIClientInstallList.push(`${name}@${version}`);
    UIClientAndVersionsList.push([name, version]);
    infoLog(`- ${name}@${version} is requested to install`);
  }
});

if (UIClientInstallList.length === 0) {
  if (resolvedTable.length !== 0) {
    // eslint-disable-next-line no-console
    console.table(resolvedTable); console.log('\n');
  } else {
    warnLog('No UI client dependencies found in package.json. Skipping **post** installation.\n');
  }
} else {
  for (let i = 0; i < UIClientInstallList.length; i += chunkSize) {
    batches.push(UIClientInstallList.slice(i, i + chunkSize));
  }
  /**
   * Here we are installing the UI client dependencies in batches.
   * This is to avoid hitting the npm install command's max argument length limit.
   * Each batch will have a maximum of chunkSize" UI client dependencies.
   */
  installAllBatches().catch((error) => {
    // eslint-disable-next-line no-console
    console.error('Failed to install all batches:', error);
    process.exit(1);
  }).then(() => {
    // After install, print resolved versions
    try {
      const fs = require('fs');

      const lockPath = path.join(process.cwd(), 'package-lock.json');
      const lock = JSON.parse(fs.readFileSync(lockPath, 'utf-8'));

      UIClientAndVersionsList.forEach(([name, requestedVersion]) => {
        let resolvedVersion = 'unknown';
        if (lock.dependencies && lock.dependencies[name] && lock.dependencies[name].version) {
          resolvedVersion = lock.dependencies[name].version;
        } else if (lock.packages && lock.packages[`node_modules/${name}`] && lock.packages[`node_modules/${name}`].version) {
          resolvedVersion = lock.packages[`node_modules/${name}`].version;
        }
        resolvedTable.push(new DomainUIClient(name, requestedVersion, resolvedVersion));
      });
      // eslint-disable-next-line no-console
      console.table(resolvedTable);
    } catch (e) {
      warnLog('Could not read resolved versions from package-lock.json:', e);
    }
  });
}
