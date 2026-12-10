/* eslint-disable no-console */
const path = require('path');
const fs = require('fs');
const { infoLog, infoHeaderLog, errorLog } = require('../utils');

const nodeModulesDir = path.resolve(__dirname, '../../node_modules');
const eufPrefix = '@euf/';
const ecufPrefix = '@ecuf/';

// Read staplesNexjsUIModules from package.json
// Find all @euf/* and @ecuf/* modules in node_modules
const eufScopes = [eufPrefix.slice(0, -1), ecufPrefix.slice(0, -1)]; // ["@euf", "@ecuf"]
const staplesNexjsUIModules = [];

eufScopes.forEach((scope) => {
  const scopeDir = path.join(nodeModulesDir, scope);
  if (fs.existsSync(scopeDir) && fs.lstatSync(scopeDir).isDirectory()) {
    const scopedPkgs = fs.readdirSync(scopeDir)
      .map((pkg) => `${scope}/${pkg}`);
    staplesNexjsUIModules.push(...scopedPkgs);
  }
});

// Collect all euf/ecuf dependencies and their versions per UI client
const eufDependencies = {};
staplesNexjsUIModules.forEach((uiClient) => {
  const modulePath = path.join(nodeModulesDir, uiClient);
  const packageJsonPath = path.join(modulePath, 'package.json');
  try {
    if (!fs.existsSync(packageJsonPath)) return;
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const deps = packageJson.dependencies || {};
    Object.entries(deps).forEach(([dep, version]) => {
      if (!dep.startsWith(eufPrefix) && !dep.startsWith(ecufPrefix)) return;
      if (!eufDependencies[dep]) eufDependencies[dep] = {};
      if (!eufDependencies[dep][version]) eufDependencies[dep][version] = [];
      eufDependencies[dep][version].push(uiClient);
    });
  } catch (error) {
    errorLog(`Error reading ${uiClient} dependencies: ${error}`);
  }
});

Object.entries(eufDependencies).forEach(([dep, versionsMap]) => {
  infoHeaderLog(`\n${dep}`);
  Object.entries(versionsMap).forEach(([version, parentApps]) => {
    infoLog(`  ${version}`);
    infoLog(`    ${parentApps.sort().join(', ')}`);
  });
});

process.exit(0);
