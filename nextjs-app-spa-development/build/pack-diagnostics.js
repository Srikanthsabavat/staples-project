#!/usr/bin/env node
/* eslint-disable no-console, quotes */
/**
 * Pack Diagnostics Script
 * Usage:
 *   node build/pack-diagnostics.js preinstall  — Snapshot workspace BEFORE npm install (stale state proof)
 *   node build/pack-diagnostics.js postinstall — Snapshot workspace AFTER npm install + domain clients
 *   node build/pack-diagnostics.js prebuild    — Snapshot workspace BEFORE next build
 *   node build/pack-diagnostics.js postbuild   — Audit .next/ build output after next build
 *   node build/pack-diagnostics.js prepack     — Audit workspace sizes before npm pack, clean .next/cache
 *   node build/pack-diagnostics.js postpack    — Show packed tarball details after npm pack
 *
 * Lifecycle: preinstall → install → postinstall → prebuild → build → postbuild → (prune) → prepack → npm pack → postpack
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const phase = process.argv[2] || 'prepack';

const SEPARATOR = `═`.repeat(80);
const THIN_SEP = `─`.repeat(80);

function log(msg) {
  console.log(`[pack-diagnostics] ${msg}`);
}

function heading(title) {
  console.log(`\n${SEPARATOR}`);
  console.log(`  ${title}`);
  console.log(SEPARATOR);
}

function run(cmd, opts = {}) {
  try {
    return execSync(cmd, { cwd: ROOT, encoding: 'utf8', timeout: 30000, ...opts }).trim();
  } catch {
    return '(command failed)';
  }
}

function getDirSize(dirPath, timeout = 15000) {
  try {
    return execSync(`du -sh "${dirPath}" 2>/dev/null`, { cwd: ROOT, encoding: 'utf8', timeout }).trim().split('\t')[0];
  } catch {
    return 'N/A';
  }
}

function dirExists(dirPath) {
  return fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory();
}

/**
 * Reusable workspace snapshot — prints sizes for all key directories.
 * Used by preinstall, postinstall, and prebuild to create a comparison trail.
 */
function workspaceSnapshot(label) {
  heading(`${label} — Workspace Snapshot`);

  log('Directory sizes:');
  console.log(THIN_SEP);

  const dirs = [
    ['.next', 60000],
    ['.next/cache', 60000],
    ['.next/server', 30000],
    ['.next/static', 30000],
    ['.next/trace', 15000],
    ['node_modules', 120000],
    ['src', 15000],
    ['config', 15000],
    ['plugins', 15000],
    ['public', 15000],
    ['build', 15000],
    ['workspace-modules', 30000],
    ['node-local-config', 15000],
    ['target', 30000],
  ];

  for (const [d, timeout] of dirs) {
    const fullPath = path.join(ROOT, d);
    if (dirExists(fullPath)) {
      const size = getDirSize(fullPath, timeout);
      console.log(`  ${size.padStart(10)}   ${d}/`);
    } else {
      console.log(`  ${'—'.padStart(10)}   ${d}/  (not found)`);
    }
  }

  // Check for leftover .tgz files from previous packs
  const tgzFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.tgz'));
  if (tgzFiles.length > 0) {
    console.log(THIN_SEP);
    log(`STALE .tgz files found (from previous npm pack):`);
    for (const tgz of tgzFiles) {
      const tgzPath = path.join(ROOT, tgz);
      log(`  ${tgz} — ${run(`ls -lh "${tgzPath}" | awk '{print $5}'`)}`);
    }
  }

  // Check for leftover package/ directory from previous pack extraction
  if (dirExists(path.join(ROOT, 'package'))) {
    log(`STALE package/ directory found (from previous tar extraction)`);
    log(`  Size: ${getDirSize(path.join(ROOT, 'package'), 30000)}`);
  }

  console.log(THIN_SEP);
  log(`Node: ${run('node --version')}`);
  log(`npm:  ${run('npm --version')}`);
  log(`Disk (workspace root): ${run('df -h . 2>/dev/null | tail -1')}`);
  heading(`${label} COMPLETE`);
}

// ─────────────────────────────────────────────────────────────────────────────
// PREINSTALL: Fast cleanup of stale node_modules (if cached in CI/CD)
// 
// Sequence:
// 1. Show workspace state BEFORE cleanup (quick, no size calculations)
// 2. Remove stale node_modules / .next/cache / lock artifacts
// 3. Exit fast so npm install proceeds
// 4. postinstall will show detailed AFTER snapshot
// ─────────────────────────────────────────────────────────────────────────────
function preinstall() {
  heading('PREINSTALL — Workspace Before Cleanup');

  // 1. Quick listing of what exists (no size calculations to stay fast)
  log('Checking for stale artifacts:');
  console.log(THIN_SEP);
  
  const nmPath = path.join(ROOT, 'node_modules');
  const cachePath = path.join(ROOT, '.next', 'cache');
  const nextPath = path.join(ROOT, '.next');
  
  if (dirExists(nmPath)) {
    log(`  ✗ node_modules/ exists (will be removed)`);
  } else {
    log(`  ✓ node_modules/ — not found`);
  }
  
  if (dirExists(cachePath)) {
    log(`  ✗ .next/cache/ exists (will be removed)`);
  } else {
    log(`  ✓ .next/cache/ — not found`);
  }
  
  if (dirExists(nextPath)) {
    log(`  ✓ .next/ exists`);
  }
  
  const lockArtifacts = [
    path.join(ROOT, 'npm-debug.log'),
    path.join(ROOT, '.npm'),
  ];
  let staleLocksFound = 0;
  for (const artifact of lockArtifacts) {
    if (fs.existsSync(artifact)) {
      staleLocksFound++;
    }
  }
  if (staleLocksFound > 0) {
    log(`  ✗ ${staleLocksFound} lock artifact(s) found (will be removed)`);
  }

  console.log(THIN_SEP);
  heading('PREINSTALL — Cleanup Phase');

  // 2. Remove stale node_modules (use rm -rf first — it's faster on large dirs)
  let nmRemoved = false;
  if (dirExists(nmPath)) {
    log(`Removing node_modules/ (this may take a moment)...`);
    try {
      // rm -rf is typically faster than fs.rmSync on very large directories (2.9GB+)
      run(`rm -rf "${nmPath}"`, { timeout: 120000 });
      log(`  ✓ Removed`);
      nmRemoved = true;
    } catch (err) {
      log(`  ⚠ Failed with rm -rf: ${err.message}`);
      try {
        fs.rmSync(nmPath, { recursive: true, force: true });
        log(`  ✓ Removed via fs.rmSync`);
        nmRemoved = true;
      } catch (err2) {
        log(`  ✗ Could not remove (npm install may re-use stale packages)`);
      }
    }
  }

  // 3. Remove stale .next/cache
  let cacheRemoved = false;
  if (dirExists(cachePath)) {
    log(`Removing .next/cache/...`);
    try {
      fs.rmSync(cachePath, { recursive: true, force: true });
      log(`  ✓ Removed`);
      cacheRemoved = true;
    } catch (err) {
      log(`  ⚠ Failed (non-critical): ${err.message}`);
    }
  }

  // 4. Remove lock artifacts
  let locksRemoved = 0;
  for (const artifact of lockArtifacts) {
    if (fs.existsSync(artifact)) {
      try {
        if (fs.statSync(artifact).isDirectory()) {
          fs.rmSync(artifact, { recursive: true, force: true });
        } else {
          fs.unlinkSync(artifact);
        }
        locksRemoved++;
      } catch (err) {
        // Non-critical
      }
    }
  }

  // 5. Summary
  console.log(THIN_SEP);
  log(`✓ Cleanup complete`);
  if (nmRemoved || cacheRemoved || locksRemoved > 0) {
    const cleaned = [];
    if (nmRemoved) cleaned.push('node_modules');
    if (cacheRemoved) cleaned.push('.next/cache');
    if (locksRemoved) cleaned.push(`${locksRemoved} lock artifact(s)`);
    log(`  Removed: ${cleaned.join(', ')}`);
  }
  log(`✓ Ready for npm install`);
  heading('PREINSTALL COMPLETE');
}

// ─────────────────────────────────────────────────────────────────────────────
// POSTINSTALL: Snapshot after npm install + domain client installations
// ─────────────────────────────────────────────────────────────────────────────
function postinstall() {
  workspaceSnapshot('POSTINSTALL DIAGNOSTICS');
}

// ─────────────────────────────────────────────────────────────────────────────
// PREBUILD: Snapshot right before next build starts
// ─────────────────────────────────────────────────────────────────────────────
function prebuild() {
  workspaceSnapshot('PREBUILD DIAGNOSTICS');
}

// ─────────────────────────────────────────────────────────────────────────────
// PREPACK: Audit workspace state and clean .next/cache
// ─────────────────────────────────────────────────────────────────────────────
function prepack() {
  heading('PREPACK DIAGNOSTICS — Workspace Audit');

  // 1. Top-level directory sizes
  log('Top-level directory sizes:');
  console.log(THIN_SEP);
  const topDirs = ['.next', '.next/cache', '.next/server', '.next/static', '.next/trace',
    'src', 'config', 'plugins', 'public', 'build'];
  for (const d of topDirs) {
    const fullPath = path.join(ROOT, d);
    if (dirExists(fullPath)) {
      const size = getDirSize(fullPath, 60000);
      console.log(`  ${size.padStart(10)}   ${d}/`);
    } else {
      console.log(`  ${'—'.padStart(10)}   ${d}/  (not found)`);
    }
  }
  if (dirExists(path.join(ROOT, 'node_modules'))) {
    const nmSize = getDirSize(path.join(ROOT, 'node_modules'), 120000);
    console.log(`  ${nmSize.padStart(10)}   node_modules/`);
  }
  console.log(THIN_SEP);

  // 2. Check for stale .next/cache and clean it
  const cachePath = path.join(ROOT, '.next', 'cache');
  if (dirExists(cachePath)) {
    log(`STALE .next/cache DETECTED — Size: ${getDirSize(cachePath, 60000)}`);
    log(`Listing .next/cache top-level contents:`);
    console.log(run(`ls -lah "${cachePath}" 2>/dev/null`));

    log(`Cleaning .next/cache...`);
    try {
      fs.rmSync(cachePath, { recursive: true, force: true });
      log(`.next/cache removed successfully`);
    } catch (err) {
      log(`Failed to remove .next/cache: ${err.message}`);
      run(`rm -rf "${cachePath}"`);
      log(`Retried with rm -rf`);
    }
  } else {
    log('No .next/cache found — workspace is clean');
  }

  // 3. Remove nested duplicate dependencies from bundled packages
  //    These are never used at runtime (webpack aliases resolve to root copies)
  //    but they bloat the tarball by ~300-400MB when packed via bundleDependencies.
  log('Cleaning nested duplicate dependencies from bundled packages...');
  console.log(THIN_SEP);

  const nestedDupes = [
    // staples-ui ships its own next@14 + @next/swc (~211M)
    'node_modules/staples-ui/node_modules/next',
    'node_modules/staples-ui/node_modules/@next',
    'node_modules/staples-ui/node_modules/@swc',
    'node_modules/staples-ui/node_modules/styled-components',
    // @euf packages nest react@16 + react-dom@16 + styled-components@5
    'node_modules/@euf/ele-hf/node_modules/react',
    'node_modules/@euf/ele-hf/node_modules/react-dom',
    'node_modules/@euf/ele-hf/node_modules/styled-components',
    'node_modules/@euf/ele-idm/node_modules/react',
    'node_modules/@euf/ele-idm/node_modules/react-dom',
    'node_modules/@euf/ele-idm/node_modules/styled-components',
    'node_modules/@euf/ele-loyalty/node_modules/react',
    'node_modules/@euf/ele-loyalty/node_modules/react-dom',
    'node_modules/@euf/ele-loyalty/node_modules/styled-components',
    'node_modules/@euf/ele-user/node_modules/react',
    'node_modules/@euf/ele-user/node_modules/react-dom',
    'node_modules/@euf/ele-user/node_modules/styled-components',
    'node_modules/@euf/ele-order-tile/node_modules/react',
    'node_modules/@euf/ele-order-tile/node_modules/react-dom',
    'node_modules/@euf/ele-quick-order/node_modules/react',
    'node_modules/@euf/ele-quick-order/node_modules/react-dom',
    'node_modules/@euf/ars-ui-components/node_modules/react',
    'node_modules/@euf/ars-ui-components/node_modules/react-dom',
    'node_modules/@euf/cc-ui-cart/node_modules/react',
    'node_modules/@euf/cc-ui-cart/node_modules/react-dom',
    'node_modules/@euf/cc-ui-common/node_modules/react',
    'node_modules/@euf/cc-ui-common/node_modules/react-dom',
    'node_modules/@euf/cc-ui-common/node_modules/axios',
    'node_modules/@euf/client-service-gse/node_modules/axios',
    'node_modules/@euf/client-service-gse/node_modules/jest',
    'node_modules/@euf/client-service-gse/node_modules/jest-cli',
    'node_modules/@euf/client-service-lpd/node_modules/axios',
    'node_modules/@ecuf/common/node_modules/react',
    'node_modules/@ecuf/common/node_modules/react-dom',
    'node_modules/@euf/list-ui-components/node_modules/react',
    'node_modules/@euf/list-ui-components/node_modules/react-dom',
    'node_modules/@euf/ele-project-lpdcomponents/node_modules/react',
    'node_modules/@euf/ele-project-lpdcomponents/node_modules/react-dom',
  ];

  let cleanedSize = 0;
  let cleanedCount = 0;
  for (const rel of nestedDupes) {
    const fullPath = path.join(ROOT, rel);
    if (dirExists(fullPath)) {
      const size = getDirSize(fullPath, 10000);
      try {
        fs.rmSync(fullPath, { recursive: true, force: true });
        log(`  Removed ${rel}/ (was ${size})`);
        cleanedCount++;
        // Parse size for total
        const num = parseFloat(size);
        if (size.includes('G')) cleanedSize += num * 1024;
        else if (size.includes('M')) cleanedSize += num;
        else if (size.includes('K')) cleanedSize += num / 1024;
      } catch (err) {
        log(`  FAILED to remove ${rel}/: ${err.message}`);
      }
    }
  }
  log(`Cleaned ${cleanedCount} nested duplicates (~${cleanedSize.toFixed(0)}M freed)`);
  console.log(THIN_SEP);

  // 4. Check for other stale dirs
  const unexpectedDirs = ['workspace-modules', 'node-local-config', 'target'];
  for (const d of unexpectedDirs) {
    const fullPath = path.join(ROOT, d);
    if (dirExists(fullPath)) {
      log(`${d}/ exists — Size: ${getDirSize(fullPath, 30000)}`);
    }
  }

  // 5. Environment info
  console.log(THIN_SEP);
  log(`Node: ${run('node --version')}`);
  log(`npm:  ${run('npm --version')}`);

  // 6. Show files array from package.json
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    log(`package.json "files" array: ${JSON.stringify(pkg.files, null, 2)}`);
    if (pkg.bundledDependencies) {
      log(`bundledDependencies count: ${pkg.bundledDependencies.length}`);
    }
  } catch { /* ignore */ }

  // 7. Post-cleanup sizes
  const nextDir = path.join(ROOT, '.next');
  if (dirExists(nextDir)) {
    log(`.next/ after cache cleanup: ${getDirSize(nextDir, 60000)}`);
  }
  if (dirExists(path.join(ROOT, 'node_modules'))) {
    log(`node_modules/ after dedup cleanup: ${getDirSize(path.join(ROOT, 'node_modules'), 120000)}`);
  }

  heading('PREPACK COMPLETE');
}

// ─────────────────────────────────────────────────────────────────────────────
// POSTPACK: Show what got packed
// ─────────────────────────────────────────────────────────────────────────────
function postpack() {
  heading('POSTPACK DIAGNOSTICS — Pack Output Audit');

  // 1. Find the .tgz file
  const tgzFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.tgz'));
  if (tgzFiles.length === 0) {
    log('No .tgz file found in project root (normal if dry-run only)');
  } else {
    for (const tgz of tgzFiles) {
      const tgzPath = path.join(ROOT, tgz);
      log(`Tarball: ${tgz}`);
      log(`  Size: ${run(`ls -lh "${tgzPath}" | awk '{print $5}'`)}`);
    }
  }

  // 2. Dry-run file count breakdown
  log('Running npm pack --dry-run for file inventory...');
  console.log(THIN_SEP);

  const dryRunOutput = run('npm pack --dry-run 2>&1', { timeout: 300000 });
  const lines = dryRunOutput.split('\n');

  // Extract summary lines
  const summaryLines = lines.filter(
    (l) => l.includes('total files') || l.includes('own files') || l.includes('bundled files') ||
           l.includes('Tarball') || l.includes('package size') || l.includes('unpacked size')
  );
  if (summaryLines.length) {
    log('Pack summary:');
    summaryLines.forEach((l) => console.log(`  ${l.replace('npm notice ', '')}`));
  }

  // Count files by top-level directory
  const dirCounts = {};
  const dirSizes = {};
  const sizeRegex = /npm notice\s+([\d.]+[kMG]?B?)\s+(.+)/;
  for (const line of lines) {
    const match = line.match(sizeRegex);
    if (match) {
      const sizeStr = match[1];
      const filePath = match[2];
      const topDir = filePath.split('/')[0];
      dirCounts[topDir] = (dirCounts[topDir] || 0) + 1;

      let bytes = 0;
      const sizeNum = parseFloat(sizeStr);
      if (sizeStr.includes('kB')) bytes = sizeNum * 1024;
      else if (sizeStr.includes('MB')) bytes = sizeNum * 1024 * 1024;
      else if (sizeStr.includes('GB')) bytes = sizeNum * 1024 * 1024 * 1024;
      else bytes = sizeNum;
      dirSizes[topDir] = (dirSizes[topDir] || 0) + bytes;
    }
  }

  console.log(THIN_SEP);
  log('Files per top-level directory in pack:');
  const entries = Object.entries(dirCounts).sort((a, b) => (dirSizes[b[0]] || 0) - (dirSizes[a[0]] || 0));
  for (const [dir, count] of entries) {
    const sizeBytes = dirSizes[dir] || 0;
    let sizeLabel;
    if (sizeBytes > 1024 * 1024 * 1024) sizeLabel = `${(sizeBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
    else if (sizeBytes > 1024 * 1024) sizeLabel = `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`;
    else if (sizeBytes > 1024) sizeLabel = `${(sizeBytes / 1024).toFixed(1)} KB`;
    else sizeLabel = `${sizeBytes} B`;
    console.log(`  ${sizeLabel.padStart(12)}  ${String(count).padStart(8)} files  ${dir}/`);
  }

  // 3. Check if .next/cache leaked in
  const cacheFiles = lines.filter((l) => l.includes('.next/cache'));
  if (cacheFiles.length > 0) {
    log(`ALERT: ${cacheFiles.length} files from .next/cache leaked into the pack!`);
    cacheFiles.slice(0, 10).forEach((l) => console.log(`  ${l}`));
    if (cacheFiles.length > 10) log(`  ... and ${cacheFiles.length - 10} more`);
  } else {
    log('No .next/cache files in pack');
  }

  heading('POSTPACK COMPLETE');
}

// ─────────────────────────────────────────────────────────────────────────────
// POSTBUILD: Audit .next/ output right after next build
// ─────────────────────────────────────────────────────────────────────────────
function postbuild() {
  heading('POSTBUILD DIAGNOSTICS — Next.js Build Output Audit');

  const nextDir = path.join(ROOT, '.next');
  if (!dirExists(nextDir)) {
    log('.next/ directory not found — build may have failed');
    heading('POSTBUILD COMPLETE');
    return;
  }

  // 1. .next/ subdirectory breakdown
  log('.next/ build output breakdown:');
  console.log(THIN_SEP);
  const nextSubDirs = ['cache', 'cache/webpack', 'cache/swc', 'server', 'server/pages',
    'server/vendor-chunks', 'static', 'trace'];
  const totalNextSize = getDirSize(nextDir, 60000);
  console.log(`  ${totalNextSize.padStart(10)}   .next/  (TOTAL)`);
  for (const d of nextSubDirs) {
    const fullPath = path.join(nextDir, d);
    if (dirExists(fullPath)) {
      const size = getDirSize(fullPath, 60000);
      console.log(`  ${size.padStart(10)}   .next/${d}/`);
    }
  }
  console.log(THIN_SEP);

  // 2. Warn about .next/cache size
  const cachePath = path.join(nextDir, 'cache');
  if (dirExists(cachePath)) {
    const cacheSize = getDirSize(cachePath, 60000);
    log(`WARNING: .next/cache exists — Size: ${cacheSize}`);
    log('This will be cleaned by prepack before npm pack runs.');
    log('.next/cache contents:');
    console.log(run(`ls -lah "${cachePath}" 2>/dev/null`));
  } else {
    log('.next/cache not present — clean build');
  }

  // 3. Size comparison: with cache vs without cache
  const serverSize = dirExists(path.join(nextDir, 'server')) ? getDirSize(path.join(nextDir, 'server'), 60000) : 'N/A';
  const staticSize = dirExists(path.join(nextDir, 'static')) ? getDirSize(path.join(nextDir, 'static'), 60000) : 'N/A';
  console.log(THIN_SEP);
  log(`Build output summary (what ships to production):`);
  log(`  .next/server/:  ${serverSize}`);
  log(`  .next/static/:  ${staticSize}`);
  log(`  .next/ total:   ${totalNextSize}`);
  if (dirExists(cachePath)) {
    // Calculate non-cache size
    log(`  .next/ minus cache (actual deployable): see prepack output`);
  }

  // 4. node_modules size for reference
  if (dirExists(path.join(ROOT, 'node_modules'))) {
    log(`  node_modules/:  ${getDirSize(path.join(ROOT, 'node_modules'), 120000)}`);
  }

  heading('POSTBUILD COMPLETE');
}

// ─────────────────────────────────────────────────────────────────────────────
const phases = {
  preinstall,
  postinstall,
  prebuild,
  postbuild,
  prepack,
  postpack,
};

if (phases[phase]) {
  phases[phase]();
} else {
  console.error(`Unknown phase: ${phase}`);
  console.error(`Available: ${Object.keys(phases).join(', ')}`);
  process.exit(1);
}
