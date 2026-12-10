#!/usr/bin/env node

/**
 * SPA UI Client Dependencies Manager
 * 
 * Manages @ecuf/*-ui-client dependencies across dotcom and SBA instances.
 * Supports checking current versions, resolving beta/latest tags, and applying updates.
 * 
 * Usage:
 *   npm run deps [-- options]
 *   node build/analyze/spa-dependencies-manager.js [options]
 * 
 * Options:
 *   --beta              Resolve and display beta tagged versions
 *   --latest            Resolve and display latest tagged versions
 *   --apply             Apply resolved versions to package.json (use with --beta or --latest)
 *   --sync              Clone missing workspace repos and pull latest on existing ones
 *   --clean             Delete all workspace module repos and re-clone (implies --sync)
 *   --branch <name>     Branch to checkout/pull (default: master, use with --sync)
 * 
 * Environment Variables:
 *   NODE_APP_INSTANCE   Filter dependencies by instance (dotcom|sba)
 * 
 * Examples:
 *   npm run deps                                    # List all current versions
 *   NODE_APP_INSTANCE=dotcom npm run deps          # List dotcom only
 *   npm run deps -- --beta                          # Check beta versions
 *   npm run deps -- --beta --apply                  # Apply beta versions
 *   npm run deps -- --latest                        # Check latest versions
 *   npm run deps -- --latest --apply                # Apply latest with ^ prefix
 *   npm run deps -- --sync                          # Clone/pull all workspace repos (master)
 *   npm run deps -- --sync --branch next-15         # Clone/pull all workspace repos (next-15)
 *   npm run deps -- --clean                         # Wipe & re-clone all workspace repos
 *   npm run deps -- --clean --branch next-15        # Wipe & re-clone on specific branch
 */

const { execSync } = require('child_process');
const readline = require('readline');
const fs = require('fs');
const path = require('path');

const PACKAGE_JSON_PATH = path.resolve(__dirname, '../../package.json');
const WORKSPACE_MODULES_DIR = path.resolve(__dirname, '../../workspace-modules');
const BITBUCKET_BASE_URL = 'ssh://git@bitbucket.staples.com:7999/euf';

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
};

/**
 * Read and parse package.json
 */
function readPackageJson() {
  try {
    const content = fs.readFileSync(PACKAGE_JSON_PATH, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`${colors.red}Error reading package.json:${colors.reset}`, error.message);
    process.exit(1);
  }
}

/**
 * Write updated package.json
 */
function writePackageJson(packageJson) {
  try {
    fs.writeFileSync(PACKAGE_JSON_PATH, JSON.stringify(packageJson, null, 2) + '\n', 'utf8');
    console.log(`\n${colors.green}✓ package.json updated successfully${colors.reset}`);
  } catch (error) {
    console.error(`${colors.red}Error writing package.json:${colors.reset}`, error.message);
    process.exit(1);
  }
}

/**
 * Get dependencies based on NODE_APP_INSTANCE
 */

function getDependencies(spaDeps, instance) {
  const {
    dotcomOnlyDependencies = {},
    saOnlyDependencies = {},
    dotcomAndSaDependencies = {},
  } = spaDeps;

  const normalizedInstance = (instance || 'both').toLowerCase();

  if (normalizedInstance === 'dotcom') {
    return {
      ...dotcomOnlyDependencies,
      ...dotcomAndSaDependencies,
    };
  }

  if (normalizedInstance === 'sba' || normalizedInstance === 'sa') {
    return {
      ...saOnlyDependencies,
      ...dotcomAndSaDependencies,
    };
  }

  if (normalizedInstance === 'both' || normalizedInstance === 'all') {
    return {
      ...dotcomOnlyDependencies,
      ...saOnlyDependencies,
      ...dotcomAndSaDependencies,
    };
  }

  console.error(
    `${colors.red}Invalid NODE_APP_INSTANCE="${instance}". Supported values: dotcom, sba, sa, both, all${colors.reset}`
  );
  process.exit(1);
}


/**
 * Get npm dist-tag version for a package
 */
function getNpmVersion(packageName, tag = 'latest') {
  try {
    const command = `npm info ${packageName} dist-tags.${tag}`;
    const version = execSync(command, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
    return version || null;
  } catch (error) {
    console.error(`${colors.dim}Warning: Could not fetch ${tag} version for ${packageName}${colors.reset}`);
    return null;
  }
}

/**
 * Resolve versions for all packages
 */
function resolveVersions(dependencies, tag = 'latest') {
  const resolved = {};
  const packages = Object.keys(dependencies);
  
  console.log(`\n${colors.cyan}Resolving ${tag} versions for ${packages.length} packages...${colors.reset}\n`);
  
  packages.forEach((pkg, index) => {
    process.stdout.write(`\x1b[K${colors.dim}[${index + 1}/${packages.length}] Checking ${pkg}...${colors.reset}\r`);
    
    const currentVersion = dependencies[pkg];
    const resolvedVersion = getNpmVersion(pkg, tag);
    
    resolved[pkg] = {
      current: currentVersion,
      resolved: resolvedVersion,
    };
  });
  
  // Clear the progress line
  process.stdout.write('\x1b[K\n');
  
  return resolved;
}

/**
 * Print dependencies table
 */
function printTable(dependencies, resolvedVersions = null, instance = null) {
  const packages = Object.keys(dependencies).sort();
  
  if (packages.length === 0) {
    console.log(`\n${colors.yellow}No dependencies found${colors.reset}`);
    return;
  }

  // Table header
  const instanceLabel = instance ? ` (${instance.toUpperCase()})` : '';
  console.log(`\n${colors.bright}SPA UI Client Dependencies${instanceLabel}${colors.reset}`);
  console.log('─'.repeat(100));
  
  if (resolvedVersions) {
    console.log(
      `${colors.bright}${'Package'.padEnd(40)} | ${'Current Version'.padEnd(20)} | ${'Resolved Version'.padEnd(20)}${colors.reset}`
    );
  } else {
    console.log(
      `${colors.bright}${'Package'.padEnd(40)} | ${'Version'.padEnd(20)}${colors.reset}`
    );
  }
  console.log('─'.repeat(100));

  // Table rows
  packages.forEach((pkg) => {
    const currentVersion = dependencies[pkg];
    
    if (resolvedVersions && resolvedVersions[pkg]) {
      const resolved = resolvedVersions[pkg].resolved;
      const resolvedDisplay = resolved || `${colors.red}Not found${colors.reset}`;
      const versionChanged = resolved && resolved !== currentVersion.replace(/^[\^~]/, '');
      
      const currentColor = versionChanged ? colors.yellow : colors.reset;
      const resolvedColor = versionChanged ? colors.green : colors.reset;
      
      console.log(
        `${pkg.padEnd(40)} | ${currentColor}${currentVersion.padEnd(20)}${colors.reset} | ${resolvedColor}${resolvedDisplay.padEnd(20)}${colors.reset}`
      );
    } else {
      console.log(
        `${pkg.padEnd(40)} | ${currentVersion.padEnd(20)}`
      );
    }
  });
  
  console.log('─'.repeat(100));
  console.log(`${colors.dim}Total: ${packages.length} packages${colors.reset}\n`);
}

/**
 * Apply resolved versions to package.json
 */
function applyVersions(packageJson, resolvedVersions, prefix = '') {
  const { spaUiClientDependencies } = packageJson;
  const { dotcomOnlyDependencies = {}, saOnlyDependencies = {}, dotcomAndSaDependencies = {} } = spaUiClientDependencies;
  
  let updatedCount = 0;

  Object.keys(resolvedVersions).forEach((pkg) => {
    const { resolved } = resolvedVersions[pkg];
    
    if (!resolved) {
      console.log(`${colors.yellow}Skipping ${pkg}: No resolved version${colors.reset}`);
      return;
    }

    const newVersion = `${prefix}${resolved}`;

    // Update in the appropriate dependency group
    if (dotcomOnlyDependencies[pkg] !== undefined) {
      dotcomOnlyDependencies[pkg] = newVersion;
      updatedCount++;
    }
    if (saOnlyDependencies[pkg] !== undefined) {
      saOnlyDependencies[pkg] = newVersion;
      updatedCount++;
    }
    if (dotcomAndSaDependencies[pkg] !== undefined) {
      dotcomAndSaDependencies[pkg] = newVersion;
      updatedCount++;
    }
  });

  packageJson.spaUiClientDependencies = {
    dotcomOnlyDependencies,
    saOnlyDependencies,
    dotcomAndSaDependencies,
  };

  console.log(`\n${colors.green}Updated ${updatedCount} package versions${colors.reset}`);
  
  return packageJson;
}

/**
 * Get the branch name from CLI args
 */
function getBranchArg(args) {
  const branchIndex = args.indexOf('--branch');
  if (branchIndex !== -1 && args[branchIndex + 1]) {
    return args[branchIndex + 1];
  }
  return 'master';
}

/**
 * Derive git repo name from a workspace path entry.
 * e.g. "workspace-modules/ars-ui-client" → "ars-ui-client"
 */
function getRepoName(workspacePath) {
  return path.basename(workspacePath);
}

/**
 * Prompt the user for yes/no confirmation.
 */
function confirm(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(`${question} (y/N) `, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase() === 'y');
    });
  });
}

/**
 * Delete all workspace module directories listed in the workspaces array.
 */
async function cleanWorkspaces(workspaceEntries) {
  const dirs = workspaceEntries.map((ws) => {
    const repoName = getRepoName(ws);
    return path.join(WORKSPACE_MODULES_DIR, repoName);
  }).filter((dir) => fs.existsSync(dir));

  if (dirs.length === 0) {
    console.log(`\n${colors.yellow}No workspace module directories to clean${colors.reset}`);
    return;
  }

  console.log(`\n${colors.red}${colors.bright}The following ${dirs.length} directories will be deleted:${colors.reset}`);
  dirs.forEach((dir) => console.log(`  ${colors.red}✗${colors.reset} ${path.basename(dir)}`));

  const yes = await confirm(`\n${colors.yellow}Continue?${colors.reset}`);
  if (!yes) {
    console.log(`${colors.dim}Aborted.${colors.reset}`);
    process.exit(0);
  }

  dirs.forEach((dir) => {
    console.log(`${colors.dim}  Removing ${path.basename(dir)}...${colors.reset}`);
    fs.rmSync(dir, { recursive: true, force: true });
  });

  console.log(`${colors.green}✓ Cleaned ${dirs.length} workspace module directories${colors.reset}`);
}

/**
 * Sync all workspace modules: clone if missing, pull latest if present.
 * @param {string[]} workspaces - workspaces array from package.json
 * @param {string} branch - git branch to clone/checkout
 * @param {boolean} cloneOnly - if true, only clone missing repos (skip updates)
 */
function syncWorkspaces(workspaces, branch, cloneOnly = false) {
  const workspaceEntries = (workspaces || []).filter((ws) => ws.startsWith('workspace-modules/'));

  if (workspaceEntries.length === 0) {
    console.error(`${colors.red}No workspace-modules/* entries found in package.json workspaces${colors.reset}`);
    process.exit(1);
  }

  console.log(`\n${colors.bright}${cloneOnly ? 'Cloning' : 'Syncing'} ${workspaceEntries.length} workspace modules (branch: ${branch})${colors.reset}`);
  console.log('─'.repeat(100));

  // Ensure the workspace-modules directory exists
  if (!fs.existsSync(WORKSPACE_MODULES_DIR)) {
    fs.mkdirSync(WORKSPACE_MODULES_DIR, { recursive: true });
  }

  const results = { cloned: [], updated: [], skipped: [], failed: [] };

  workspaceEntries.forEach((ws) => {
    const repoName = getRepoName(ws);
    const targetDir = path.join(WORKSPACE_MODULES_DIR, repoName);
    const repoUrl = `${BITBUCKET_BASE_URL}/${repoName}.git`;

    if (!fs.existsSync(targetDir)) {
      // Clone
      console.log(`\n${colors.cyan}[CLONE]${colors.reset} ${repoName}`);
      console.log(`${colors.dim}  → ${repoUrl}${colors.reset}`);
      try {
        execSync(`git clone --branch ${branch} ${repoUrl} ${targetDir}`, {
          stdio: 'inherit',
        });
        results.cloned.push(repoName);
      } catch {
        console.error(`${colors.red}  ✗ Clone failed for ${repoName}${colors.reset}`);
        results.failed.push(repoName);
      }
    } else if (fs.existsSync(path.join(targetDir, '.git'))) {
      if (cloneOnly) {
        // --clone mode: skip existing repos
        console.log(`\n${colors.dim}[EXISTS]${colors.reset} ${repoName} — already cloned, skipping`);
        results.skipped.push(repoName);
      } else {
      // Update existing repo
      console.log(`\n${colors.blue}[UPDATE]${colors.reset} ${repoName}`);
      try {
        // Fetch all remotes
        execSync('git fetch --all', { cwd: targetDir, stdio: 'pipe' });

        // Check if branch exists locally
        try {
          execSync(`git rev-parse --verify ${branch}`, { cwd: targetDir, stdio: 'pipe' });
          // Branch exists locally — checkout and pull
          execSync(`git checkout ${branch}`, { cwd: targetDir, stdio: 'pipe' });
        } catch {
          // Branch doesn't exist locally — checkout from origin
          execSync(`git checkout -b ${branch} origin/${branch}`, { cwd: targetDir, stdio: 'pipe' });
        }

        execSync(`git pull origin ${branch}`, { cwd: targetDir, stdio: 'pipe' });

        // Show current commit
        const head = execSync('git log -1 --oneline', { cwd: targetDir, encoding: 'utf8' }).trim();
        console.log(`${colors.dim}  → ${head}${colors.reset}`);
        results.updated.push(repoName);
      } catch (error) {
        console.error(`${colors.red}  ✗ Update failed for ${repoName}: ${error.message}${colors.reset}`);
        results.failed.push(repoName);
      }
      }
    } else {
      // Directory exists but not a git repo
      console.log(`\n${colors.yellow}[SKIP]${colors.reset} ${repoName} — directory exists but is not a git repo`);
      results.skipped.push(repoName);
    }
  });

  // Summary
  console.log('\n' + '─'.repeat(100));
  console.log(`${colors.bright}Sync Summary${colors.reset}`);
  if (results.cloned.length) {
    console.log(`${colors.green}  Cloned:  ${results.cloned.length}${colors.reset} — ${results.cloned.join(', ')}`);
  }
  if (results.updated.length) {
    console.log(`${colors.blue}  Updated: ${results.updated.length}${colors.reset} — ${results.updated.join(', ')}`);
  }
  if (results.skipped.length) {
    console.log(`${colors.yellow}  Skipped: ${results.skipped.length}${colors.reset} — ${results.skipped.join(', ')}`);
  }
  if (results.failed.length) {
    console.log(`${colors.red}  Failed:  ${results.failed.length}${colors.reset} — ${results.failed.join(', ')}`);
  }
  console.log('');

  if (results.failed.length) {
    process.exit(1);
  }
}

/**
 * Main execution
 */
function main() {
  const args = process.argv.slice(2);
  const flags = {
    beta: args.includes('--beta'),
    latest: args.includes('--latest'),
    apply: args.includes('--apply'),
    sync: args.includes('--sync'),
    clone: args.includes('--clone'),
    clean: args.includes('--clean'),
  };

  const instance = process.env.NODE_APP_INSTANCE || 'both';

  // Read package.json
  const packageJson = readPackageJson();

  // Handle --clone, --sync, and/or --clean before dependency operations
  // --clone: only clone repos that don't exist yet (skip existing)
  // --sync: clone missing + pull latest on existing
  // --clean: wipe all then re-clone (implies --sync)
  if (flags.sync || flags.clean || flags.clone) {
    const branch = getBranchArg(args);
    const workspaceEntries = (packageJson.workspaces || []).filter((ws) => ws.startsWith('workspace-modules/'));

    if (flags.clean) {
      cleanWorkspaces(workspaceEntries).then(() => {
        syncWorkspaces(packageJson.workspaces, branch, false);
      });
      return;
    }

    syncWorkspaces(packageJson.workspaces, branch, flags.clone);
    return;
  }

  const { spaUiClientDependencies } = packageJson;

  if (!spaUiClientDependencies) {
    console.error(`${colors.red}Error: spaUiClientDependencies not found in package.json${colors.reset}`);
    process.exit(1);
  }

  // Get dependencies based on instance filter
  const dependencies = getDependencies(spaUiClientDependencies, instance);

  // Operation 1: Print all versions as-is in table
  if (!flags.beta && !flags.latest) {
    printTable(dependencies, null, instance);
    return;
  }

  // Operations 4-5: Beta version resolution and optional apply
  if (flags.beta) {
    const resolvedVersions = resolveVersions(dependencies, 'beta');
    printTable(dependencies, resolvedVersions, instance);

    if (flags.apply) {
      console.log(`\n${colors.cyan}Applying beta versions to package.json...${colors.reset}`);
      const updatedPackageJson = applyVersions(packageJson, resolvedVersions, '');
      writePackageJson(updatedPackageJson);
    } else {
      console.log(`\n${colors.dim}💡 Tip: Use --apply flag to update package.json with beta versions${colors.reset}`);
    }
    return;
  }

  // Operations 6-7: Latest version resolution and optional apply with ^
  if (flags.latest) {
    const resolvedVersions = resolveVersions(dependencies, 'latest');
    printTable(dependencies, resolvedVersions, instance);

    if (flags.apply) {
      console.log(`\n${colors.cyan}Applying latest versions to package.json with ^ prefix...${colors.reset}`);
      const updatedPackageJson = applyVersions(packageJson, resolvedVersions, '^');
      writePackageJson(updatedPackageJson);
    } else {
      console.log(`\n${colors.dim}💡 Tip: Use --apply flag to update package.json with latest versions (^ prefix)${colors.reset}`);
    }
  }
}

// Execute
try {
  main();
} catch (error) {
  console.error(`\n${colors.red}Fatal error:${colors.reset}`, error.message);
  process.exit(1);
}
