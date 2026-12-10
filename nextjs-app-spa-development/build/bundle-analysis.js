#!/usr/bin/env node
/* eslint-disable no-console */
/**
 * Analyze the full transitive closure of bundleDependencies
 * to understand tarball size breakdown.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = process.cwd();

function getPkgDeps(pkgName) {
  const locations = [
    path.join(ROOT, 'node_modules', pkgName, 'package.json'),
  ];
  for (const pjson of locations) {
    if (fs.existsSync(pjson)) {
      const pkg = JSON.parse(fs.readFileSync(pjson, 'utf8'));
      return {
        deps: Object.keys(pkg.dependencies || {}),
        optDeps: Object.keys(pkg.optionalDependencies || {}),
      };
    }
  }
  return { deps: [], optDeps: [] };
}

// Read bundleDependencies from package.json
const rootPkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const bundled = rootPkg.bundleDependencies || rootPkg.bundledDependencies || [];

console.log('bundleDependencies:', bundled.length, 'packages');
console.log(bundled.join(', '));
console.log('');

// Walk the full transitive closure
const visited = new Set();
const queue = [...bundled];

while (queue.length > 0) {
  const pkg = queue.shift();
  if (visited.has(pkg)) continue;
  visited.add(pkg);
  const info = getPkgDeps(pkg);
  for (const dep of [...info.deps, ...info.optDeps]) {
    if (!visited.has(dep)) queue.push(dep);
  }
}

console.log('Total packages in transitive closure:', visited.size);
console.log('');

// Calculate sizes — batch du for performance
let totalSize = 0;
const pkgSizes = [];

const existing = [];
for (const pkg of visited) {
  const d = path.join(ROOT, 'node_modules', pkg);
  if (fs.existsSync(d)) {
    existing.push(pkg);
  } else {
    pkgSizes.push([pkg, -1]);
  }
}

// Run a single du command for all packages at once
const dirs = existing.map((p) => `"node_modules/${p}"`).join(' ');
try {
  const out = execSync(`du -sk ${dirs} 2>/dev/null`, { encoding: 'utf8', timeout: 120000, cwd: ROOT });
  for (const line of out.trim().split('\n')) {
    const parts = line.split('\t');
    if (parts.length >= 2) {
      const kb = parseInt(parts[0], 10);
      const dir = parts[1].replace('node_modules/', '');
      totalSize += kb;
      pkgSizes.push([dir, kb]);
    }
  }
} catch (err) {
  console.error('du failed:', err.message);
}

pkgSizes.sort((a, b) => b[1] - a[1]);

console.log('Top 30 packages by size:');
console.log('─'.repeat(60));
for (const [name, kb] of pkgSizes.slice(0, 30)) {
  if (kb < 0) {
    console.log(`       N/A  ${name} (not found in node_modules)`);
  } else {
    const mb = (kb / 1024).toFixed(1);
    console.log(`  ${mb.padStart(8)} MB  ${name}`);
  }
}

console.log('─'.repeat(60));
console.log(`  Total closure size: ${(totalSize / 1024 / 1024).toFixed(2)} GB`);
console.log('');
console.log('NOTE: This counts top-level node_modules entries.');
console.log('Packages with nested node_modules (like staples-ui) include their nested deps in the size.');
console.log('');

// Check for nested node_modules copies
console.log('Packages with nested node_modules (duplicate installs):');
console.log('─'.repeat(60));
for (const pkg of visited) {
  const nested = path.join(ROOT, 'node_modules', pkg, 'node_modules');
  if (fs.existsSync(nested) && fs.statSync(nested).isDirectory()) {
    try {
      const s = execSync(`du -sk "${nested}" 2>/dev/null`, { encoding: 'utf8', timeout: 10000 }).trim().split('\t')[0];
      const dirs = fs.readdirSync(nested).filter((f) => !f.startsWith('.'));
      console.log(`  ${pkg}/node_modules/ — ${(parseInt(s, 10) / 1024).toFixed(1)} MB, ${dirs.length} packages`);
      // List nested packages
      for (const d of dirs) {
        const nd = path.join(nested, d);
        if (fs.statSync(nd).isDirectory()) {
          if (d.startsWith('@')) {
            const scoped = fs.readdirSync(nd).filter((f) => !f.startsWith('.'));
            for (const sp of scoped) {
              const sd = path.join(nd, sp);
              try {
                const ss = execSync(`du -sk "${sd}" 2>/dev/null`, { encoding: 'utf8', timeout: 5000 }).trim().split('\t')[0];
                console.log(`    ${(parseInt(ss, 10) / 1024).toFixed(1).padStart(8)} MB  ${d}/${sp}`);
              } catch { /* ignore */ }
            }
          } else {
            try {
              const ss = execSync(`du -sk "${nd}" 2>/dev/null`, { encoding: 'utf8', timeout: 5000 }).trim().split('\t')[0];
              console.log(`    ${(parseInt(ss, 10) / 1024).toFixed(1).padStart(8)} MB  ${d}`);
            } catch { /* ignore */ }
          }
        }
      }
    } catch { /* ignore */ }
  }
}
