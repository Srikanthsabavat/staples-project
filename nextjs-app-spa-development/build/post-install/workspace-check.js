const fs = require('fs');
const path = require('path');

/**
 * Checks which UI client modules are installed via workspace-modules (symlinked) and which are installed in node_modules.
 * Returns an object keyed by module name: { [name]: { isWorkspaceInstalled, nodeModulesVersion, workspaceTarget } }
 * @param {string[]} moduleNames - List of module names to check
 * @param {string} nodeModulesDir - Absolute path to node_modules directory
 * @returns {Object<string, { isWorkspaceInstalled: boolean, nodeModulesVersion: string|null, workspaceTarget: string|null }>}
 */
function checkWorkspaceAndNodeModules(moduleNames, nodeModulesDir) {
  const result = {};
  moduleNames.forEach(name => {
    const modulePath = path.join(nodeModulesDir, name);
    let isWorkspaceInstalled = false;
    let workspaceTarget = null;
    let nodeModulesVersion = null;
    try {
      const stat = fs.lstatSync(modulePath);
      if (stat.isSymbolicLink()) {
        const linkTarget = fs.readlinkSync(modulePath);
        if (linkTarget.includes('workspace-modules')) {
          isWorkspaceInstalled = true;
          workspaceTarget = linkTarget;
        }
      }
      // Try to read version from package.json in node_modules
      const pkgJsonPath = path.join(modulePath, 'package.json');
      if (fs.existsSync(pkgJsonPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8'));
        nodeModulesVersion = pkg.version || null;
      }
    } catch (e) {
      // Module not found in node_modules
    }
    result[name] = { isWorkspaceInstalled, nodeModulesVersion, workspaceTarget };
  });
  return result;
}

module.exports = { checkWorkspaceAndNodeModules };