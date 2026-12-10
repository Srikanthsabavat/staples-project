# nextjs-app-spa — Tier-A Next.js App Shell

Unified SPA serving **staples.com** (DOTCOM) and **staplesbusiness.com** (SBA).

| | Current |
|---|---|
| **Runtime** | Node.js 22.x |
| **Framework** | Next.js ~15.3.5 (Pages Router) |
| **React** | ^18.2.0 |
| **Bundler** | Webpack 5 |
| **State** | Redux + redux-dynamic-modules |
| **Server** | Custom Express + iris-node-common |

> **Upgrade in progress**: Next.js 10→15, React 16→18, Webpack 4→5.  
> See `NEXT15-UPGRADE-ISSUES.md` for combined upgrade tracker.

---

## Quick Start

```bash
# Prerequisites: Node 22+, npm 10+, VPN, Bitbucket SSH

# DOTCOM
NODE_APP_INSTANCE=dotcom npm i
npm run fetch-dotcom-config
NODE_CONFIG_ENV=azureqa npm run dev

# SBA
NODE_APP_INSTANCE=sba npm i
npm run fetch-sba-config
NODE_CONFIG_ENV=azureqa npm run dev:sba
```

Default port is `3000`. Override: `PORT=3001 ...`

### Hosts File

```
127.0.0.1 localhost.staples.com
127.0.0.1 localhost.staplesadvantage.com
```

### Auth (Local)

Copy cookies from QA/Perf:
- DOTCOM: `SMSESSION`, `ctx-token`, `xdeviceid` → `localhost.staples.com`
- SBA: `SASESSION`, `ctx-token`, `xdeviceid` → `localhost.staplesadvantage.com`

---

## Architecture

```
Client Request → Express Server → Next.js Handler → Pages Router → Domain UI Components
                    ↓
              iris-node-common (session/auth)
              Domain API Proxy (local dev only)
              Header/Footer Cache
```

- **Routes**: Generated at build time from domain `@ecuf/*-ui-client` packages via `build/page-routes/index.js`
- **Pages**: Auto-generated in `src/pages/` — do NOT edit (except `_app.js`, `_document.js`, `_error.js`)
- **State**: Redux modules attach/detach per page via `Page.reduxModules`
- **Dual-site**: `NODE_APP_INSTANCE=dotcom|sba` controls tenant config + route selection

---

## Workspace Modules

All workspace modules are defined in the `workspaces` array in `package.json` and cloned from `ssh://git@bitbucket.staples.com:7999/euf/`.

### Manage with `npm run deps`

```bash
# List current SPA UI client dependency versions
npm run deps
NODE_APP_INSTANCE=dotcom npm run deps          # Dotcom only

# Clone all workspace repos (from package.json workspaces array)
npm run deps -- --clone                         # Clone missing repos (master)
npm run deps -- --clone --branch next-15        # Clone missing repos (specific branch)

# Sync: clone missing + pull latest on existing
npm run deps -- --sync                          # master
npm run deps -- --sync --branch next-15         # specific branch

# Clean: wipe all workspace modules and re-clone
npm run deps -- --clean                         # Re-clone on master
npm run deps -- --clean --branch next-15        # Re-clone on specific branch

# Check/apply npm registry versions
npm run deps -- --beta                          # Show beta tagged versions
npm run deps -- --beta --apply                  # Apply beta versions to package.json
npm run deps -- --latest                        # Show latest tagged versions
npm run deps -- --latest --apply                # Apply latest versions (^ prefix)
```

### Manual Clone (single repo)

```bash
cd workspace-modules
git clone ssh://git@bitbucket.staples.com:7999/euf/{domain}-ui-client.git
# Add "workspace-modules/{domain}-ui-client" to root package.json workspaces
NODE_APP_INSTANCE=dotcom npm i
```

---

## Import Patterns (NON-NEGOTIABLE)

```js
// ✅ CORRECT — use shell wrappers
import Router from '@ecuf/common/lib/router';
import Dynamic from '@ecuf/common/lib/components/dynamic';
import Link from '@ecuf/common/lib/components/link';
import Head from '@ecuf/common/lib/components/head';

// ❌ WRONG — never use direct next/* in domain code
import Router from 'next/router';
import dynamic from 'next/dynamic';
```

---

## Key Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | DOTCOM dev server |
| `npm run dev:sba` | SBA dev server |
| `npm run build:pages` | Generate DOTCOM page files |
| `npm run build:sba:pages` | Generate SBA page files |
| `npm run build` | DOTCOM production build |
| `npm run build:sba` | SBA production build |
| `npm run analyze` | Bundle analysis (DOTCOM) |
| `npm run analyze:sba` | Bundle analysis (SBA) |
| `npm run fetch-dotcom-config` | Fetch DOTCOM NPC config |
| `npm run fetch-sba-config` | Fetch SBA NPC config |

---

## Bundle Analysis

Three tools available:

- **[Webpack Bundle Analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer)**: Visual treemap
- **[whybundled](https://github.com/d4rkr00t/whybundled)**: Dependency reasons and duplicates
- **[inspectpack](https://github.com/FormidableLabs/inspectpack)**: Version skew, file duplication, sizes

```bash
npm run analyze                              # Full analysis (build + whybundled)
npm run analyze:build                        # Build only (generates .next/stats.json)
npm run analyze:whybundled -- "some-pkg"     # Query specific package
npm run analyze:inspectpack                  # All inspectpack reports
```

---

## Domain UI Clients

This shell consumes routes and components from `@ecuf/*-ui-client` packages:

| Package | Domain |
|---------|--------|
| `@ecuf/lpd-ui-client` | Home, category, PDP, deals |
| `@ecuf/search-ui-client` | Search |
| `@ecuf/cc-ui-client` | Cart/checkout |
| `@ecuf/idm-ui-client` | Login/auth |
| `@ecuf/orders-ui-client` | Orders |
| `@ecuf/user-ui-client` | User/account |
| `@ecuf/hc-ui-client` | Help center |
| `@ecuf/ars-ui-client` | Auto-replenish subscriptions |
| `@ecuf/itf-ui-client` | ITF/brand pages |
| `@ecuf/list-ui-client` | Lists |
| `@ecuf/rewards-ui-client` | Rewards/loyalty |
| `@ecuf/rplus-ui-client` | R+ membership |

Shared library: `@ecuf/common` (wrappers for router, link, dynamic, head).

---

## Route API

Each UI client exports a `nextjs-routes.js`:

```js
export default [
  {
    name: 'home',              // kebab-case, unique
    pattern: '/',              // URL pattern (string or array)
    importPath: '@euf/ecuf-lpd/src/client/home-page',  // default export
    redirects: [],             // optional
  }
];
```

---

## Page Static Properties

```js
Page.getInitialProps = async (ctx) => { /* SSR data fetching */ };
Page.reduxModules = [moduleA, moduleB];
Page.layout = { header: true, footer: true, defaultHeaderProps: { type: 'slim' } };
```

---

## Environment Variables

| Variable | Values | Purpose |
|----------|--------|---------|
| `NODE_APP_INSTANCE` | `dotcom`, `sba` | Tenant (defaults to dotcom) |
| `NODE_CONFIG_ENV` | `azureqa`, `azureperf`, `azureprod` | Config environment |
| `ENV_REGION` | `qe101`, `qe102`, `fe`, `ce`, `pe` | Region |
| `NODE_ENV` | `development`, `production` | Node environment |
| `PORT` | `3000` (default) | Server port |

---

## Documentation

| File | Purpose |
|------|---------|
| `.specify/memory/constitution.md` | Project constitution — principles, tech stack, governance |
| `.github/copilot-instructions.md` | AI agent instructions and code style |
| `NEXT15-UPGRADE-ISSUES.md` | Combined upgrade tracker (blockers, high priority, recommendations) |
| `AGENTS.md` | Spec-kit file structure and agent workflow guide |

### Spec-Kit Workflow

This project uses **spec-kit** (v0.4.3) for AI-driven project management. Agents are auto-loaded from `.github/agents/` — no manual file references needed.

| Agent | Purpose |
|-------|---------|
| `@speckit.specify` | Create feature specification |
| `@speckit.plan` | Generate implementation plan |
| `@speckit.tasks` | Break plan into tasks |
| `@speckit.implement` | Execute tasks by phase |
| `@speckit.analyze` | Cross-artifact consistency check |
| `@speckit.checklist` | Generate checklists |
| `@speckit.constitution` | Update project constitution |
| `@speckit.taskstoissues` | Convert tasks to GitHub issues |

---

## Dotcom vs SBA

`NODE_APP_INSTANCE` controls the tenant at build and runtime.

- Config files: `default.js` → `default-{dotcom|sba}.js` → `azureqa-{dotcom|sba}.js`
- Routes: DOTCOM uses `routesPath`, SBA uses `routesPathSBA` from UI client `package.json`
- Routes can be shared or separate per tenant
- Config without a `-dotcom`/`-sba` suffix applies to both tenants (defaults to DOTCOM)

---

## Domain Servers

This app shell does **not** start or manage domain servers. Domain servers (`ele-app-*`) are owned by POD teams. The shell connects to them based on `config/` `domainServers` entries. For local dev, the proxy middleware handles routing to remote QA/Perf endpoints.
