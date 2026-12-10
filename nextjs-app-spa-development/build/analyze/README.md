# Build Analysis Tools

## SPA Dependencies Manager

The `spa-dependencies-manager.js` script helps manage `@ecuf/*-ui-client` dependencies across dotcom and SBA instances.

> **Note:** This tool uses a single npm script (`npm run deps`) with command-line flags for simplicity. All functionality is accessed through flags like `--beta`, `--latest`, and `--apply`.

### Features

1. **List Dependencies** - View all current dependency versions in a table format
2. **Instance Filtering** - Filter dependencies by dotcom or SBA using `NODE_APP_INSTANCE`
3. **Beta Version Resolution** - Check latest beta versions from npm registry
4. **Latest Version Resolution** - Check latest stable versions from npm registry
5. **Apply Updates** - Apply resolved versions to package.json with `--apply` flag

### Quick Reference

```bash
# Single command with flags/args
npm run deps [-- <flags>]

# Filter by instance using environment variable
NODE_APP_INSTANCE=dotcom|sba npm run deps [-- <flags>]

# Available flags
--beta      # Resolve beta versions (requires --apply to update)
--latest    # Resolve latest versions (requires --apply to update)
--apply     # Apply resolved versions to package.json
```

### Usage

#### 1. List All Dependencies (Current Versions)

```bash
# All dependencies
npm run deps

# Dotcom only (dotcomOnlyDependencies + dotcomAndSaDependencies)
NODE_APP_INSTANCE=dotcom npm run deps

# SBA only (saOnlyDependencies + dotcomAndSaDependencies)
NODE_APP_INSTANCE=sba npm run deps
```

**Example Output:**
```
SPA UI Client Dependencies (DOTCOM)
────────────────────────────────────────────────────────────────
Package                                  | Version             
────────────────────────────────────────────────────────────────
@ecuf/ars-ui-client                      | ^1.0.24             
@ecuf/cc-ui-client                       | ^1.0.63             
@ecuf/hc-ui-client                       | ^1.0.3              
────────────────────────────────────────────────────────────────
Total: 12 packages
```

#### 2. Check Beta Versions (With Resolved Versions)

```bash
# Check beta versions for all dependencies
npm run deps -- --beta

# Check beta versions for dotcom dependencies only
NODE_APP_INSTANCE=dotcom npm run deps -- --beta

# Check beta versions for SBA dependencies only
NODE_APP_INSTANCE=sba npm run deps -- --beta
```

**Example Output:**
```
Resolving beta versions for 12 packages...

SPA UI Client Dependencies (DOTCOM)
────────────────────────────────────────────────────────────────────────────────
Package                                  | Current Version      | Resolved Version    
────────────────────────────────────────────────────────────────────────────────
@ecuf/ars-ui-client                      | ^1.0.24              | 1.0.25-beta.0       
@ecuf/cc-ui-client                       | ^1.0.63              | 1.0.64-beta.1       
────────────────────────────────────────────────────────────────────────────────
Total: 12 packages

💡 Tip: Use --apply flag to update package.json with beta versions
```

#### 3. Apply Beta Versions to package.json

```bash
# Apply beta versions for all dependencies
npm run deps -- --beta --apply

# Apply beta versions for dotcom dependencies only
NODE_APP_INSTANCE=dotcom npm run deps -- --beta --apply

# Apply beta versions for SBA dependencies only
NODE_APP_INSTANCE=sba npm run deps -- --beta --apply
```

This will update the `spaUiClientDependencies` section in package.json with the beta versions.

#### 4. Check and Apply Latest Versions (with ^ prefix)

```bash
# Check latest versions for all dependencies
npm run deps -- --latest

# Apply latest versions for all dependencies
npm run deps -- --latest --apply

# Check latest versions for dotcom dependencies only
NODE_APP_INSTANCE=dotcom npm run deps -- --latest

# Apply latest versions for dotcom dependencies only
NODE_APP_INSTANCE=dotcom npm run deps -- --latest --apply

# Apply latest versions for SBA dependencies only
NODE_APP_INSTANCE=sba npm run deps -- --latest --apply
```

**Example Output:**
```
Resolving latest versions for 12 packages...

SPA UI Client Dependencies (DOTCOM)
────────────────────────────────────────────────────────────────────────────────
Package                                  | Current Version      | Resolved Version    
────────────────────────────────────────────────────────────────────────────────
@ecuf/ars-ui-client                      | ^1.0.24              | 1.0.26              
@ecuf/cc-ui-client                       | ^1.0.63              | 1.0.65              
────────────────────────────────────────────────────────────────────────────────
Total: 12 packages

💡 Tip: Use --apply flag to update package.json with latest versions (^ prefix)
```

**With --apply flag:**
```
Applying latest versions to package.json with ^ prefix...
Updated 12 package versions
✓ package.json updated successfully
```

### Direct Script Usage

You can also run the script directly with custom flags:

```bash
# List current versions
node build/analyze/spa-dependencies-manager.js

# Check beta versions (no apply)
node build/analyze/spa-dependencies-manager.js --beta

# Apply beta versions
node build/analyze/spa-dependencies-manager.js --beta --apply

# Check latest versions (no apply)
node build/analyze/spa-dependencies-manager.js --latest

# Apply latest versions with ^ prefix
node build/analyze/spa-dependencies-manager.js --latest --apply

# With instance filter
NODE_APP_INSTANCE=dotcom node build/analyze/spa-dependencies-manager.js --beta
```

### Environment Variables

- `NODE_APP_INSTANCE` - Filter dependencies by instance
  - `dotcom` - Shows dotcomOnlyDependencies + dotcomAndSaDependencies
  - `sba` - Shows saOnlyDependencies + dotcomAndSaDependencies
  - (unset) - Shows all dependencies

### Flags

- `--beta` - Resolve beta tagged versions from npm registry
- `--latest` - Resolve latest tagged versions from npm registry
- `--apply` - Apply resolved versions to package.json (use with `--beta` or `--latest`)

### Workflow Examples

**Check what beta versions are available before updating:**
```bash
NODE_APP_INSTANCE=dotcom npm run deps -- --beta
```

**Apply beta versions for a hotfix:**
```bash
NODE_APP_INSTANCE=dotcom npm run deps -- --beta --apply
```

**Check what latest versions are available:**
```bash
npm run deps -- --latest
```

**Update all dependencies to latest stable versions:**
```bash
npm run deps -- --latest --apply
```

**Update only SBA dependencies to latest:**
```bash
NODE_APP_INSTANCE=sba npm run deps -- --latest --apply
```

### Color Legend

- **Yellow** - Current version (when different from resolved)
- **Green** - New resolved version (when different from current)
- **Red** - Version not found in npm registry
- **Dim** - Informational messages

---

## EUF Versions Analyzer

The existing `euf-versions.js` script analyzes installed `@euf` and `@ecuf` package versions.

```bash
npm run analyze:euf-versions
```
