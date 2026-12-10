# nextjs-app-spa Development Guidelines

Auto-generated from project constitution and upgrade context. Last updated: 2026-03-31

## Project Identity

- **Name**: nextjs-app-spa (Tier-A Next.js App Shell)
- **Purpose**: Unified SPA serving staples.com (DOTCOM) and staplesbusiness.com (SBA)
- **Upgrade Status**: Next.js 10→15, React 16→18, Webpack 4→5 (in progress)

## Active Technologies

- **Runtime**: Node.js 22.x
- **Framework**: Next.js ~15.3.5 (Pages Router)
- **UI**: React 18.2, styled-components, Sass/CSS Modules
- **State**: Redux + redux-dynamic-modules + redux-thunk
- **Server**: Custom Express + iris-node-common
- **Build**: Webpack 5, Babel (for @euf/@ecuf transpilation), SWC (Next.js default)
- **Package Manager**: npm 10+ with workspaces

## Project Structure

```text
nextjs-app-spa/
├── .github/
│   ├── agents/              # Spec-kit agent definitions (auto-loaded by VS Code)
│   └── copilot-instructions.md  # THIS FILE
├── .specify/
│   ├── memory/
│   │   └── constitution.md  # Project constitution (source of truth)
│   └── templates/           # Skeleton templates agents fill at runtime
├── specs/                   # Feature specs (spec-kit managed)
├── build/
│   ├── page-routes/         # Build-time route/page generation
│   ├── post-install/        # Post-install scripts
│   └── side-effects/        # Tree-shaking workarounds
├── config/                  # Environment configs (config library)
├── plugins/                 # Next.js plugin wrappers
├── src/
│   ├── components/          # Shell components (layout, link, dynamic wrappers)
│   ├── helpers/             # Utility functions
│   ├── pages/               # Generated pages + _app.js, _document.js, _error.js
│   ├── redux/               # Store creation, base modules
│   ├── server/              # Custom Express server, middleware, utils
│   ├── shims/               # Compatibility shims (axios, pdfjs)
│   └── wrappers/            # Page wrapper HOCs (with-base-settings)
├── workspace-modules/       # Local domain UI clients (npm workspace linked)
├── NEXT15-UPGRADE-ISSUES.md  # Combined upgrade tracker (blockers, high, recommendations)
├── UPGRADE-AUDIT.md         # Original deep audit (P0-P3 issues)
├── POD-TEAM-ISSUES.md       # Per-team issue breakdown with fix code
├── next.config.js           # Webpack, transpilation, aliases, CSS rules
└── package.json             # Dependencies, scripts, workspaces
```

## Commands

```bash
# Install (set tenant first)
NODE_APP_INSTANCE=dotcom npm i
NODE_APP_INSTANCE=sba npm i

# Fetch runtime config
npm run fetch-dotcom-config
npm run fetch-sba-config

# Dev server
NODE_CONFIG_ENV=azureqa npm run dev          # DOTCOM
NODE_CONFIG_ENV=azureqa npm run dev:sba      # SBA

# Build pages/routes only
npm run build:pages                          # DOTCOM
npm run build:sba:pages                      # SBA

# Production build
npm run build                                # DOTCOM
npm run build:sba                            # SBA

# Bundle analysis
npm run analyze                              # DOTCOM
npm run analyze:sba                          # SBA
```

## Code Style

### Import Patterns (NON-NEGOTIABLE)
```js
// CORRECT — use shell wrappers
import Router from '@ecuf/common/lib/router';
import Dynamic from '@ecuf/common/lib/components/dynamic';
import Link from '@ecuf/common/lib/components/link';
import Head from '@ecuf/common/lib/components/head';

// WRONG — never use direct next/* imports in domain code
import Router from 'next/router';     // ❌
import dynamic from 'next/dynamic';   // ❌
import Link from 'next/link';         // ❌
import Head from 'next/head';         // ❌
```

### Page Static Properties
```js
Page.getInitialProps = async (ctx) => { /* ... */ };
Page.reduxModules = [moduleA, moduleB];
Page.layout = { header: true, footer: true };
```

### Redux Modules
```js
const myModule = {
  id: 'unique-module-id',           // required
  reducerMap: { stateKey: reducer }, // required
  middlewares: [analyticsMiddleware], // include if analytics needed
};
```

## Agent Instructions

- **Constitution**: Read `.specify/memory/constitution.md` for project principles and governance
- **Audit**: Read `NEXT15-UPGRADE-ISSUES.md` for combined upgrade tracker (blockers, high priority, recommendations)
- **Performance**: All suggestions must be validated against perf-env response times
- **File-first**: Read relevant source files before suggesting changes
- **Dual-tenant**: Verify changes work for both DOTCOM and SBA
- **Wrapper compliance**: Never suggest direct `next/*` imports in domain code
- **Spec-kit workflow**: Use `@speckit.specify` → `@speckit.plan` → `@speckit.tasks` → `@speckit.implement` for new features

## Current Upgrade Issues (Quick Reference)

See `NEXT15-UPGRADE-ISSUES.md` for full combined tracker. Key blockers:
1. TestLink.js conditional hook violation
2. create-page-files.js prototype pollution + protected stringification
3. next-document-overrides.js extends Next.js internals
4. _document.js double script injection
5. @ecuf/common Link wrapper double-nested `<a>`

## Spec-Kit Workflow

This project uses **spec-kit** (v0.4.3) for AI-driven project management. Agents are auto-loaded from `.github/agents/` — no manual file references needed.

| Command | Purpose |
|---------|--------|
| `@speckit.specify` | Create feature specification from description |
| `@speckit.clarify` | Ask clarification questions about a spec |
| `@speckit.plan` | Generate implementation plan with research |
| `@speckit.tasks` | Break plan into dependency-ordered tasks |
| `@speckit.implement` | Execute tasks phase by phase |
| `@speckit.analyze` | Cross-artifact consistency analysis |
| `@speckit.checklist` | Generate domain-specific checklists |
| `@speckit.constitution` | Update project constitution |
| `@speckit.taskstoissues` | Convert tasks to GitHub issues |

See `AGENTS.md` for full file structure explanation and workflow details.

<!-- MANUAL ADDITIONS START -->
## Local Development Notes

### Prerequisites
- **VPN**: Required for npm install and config fetch (internal registry + internal git clones)
- **Bitbucket SSH**: Ensure SSH keys configured for `bitbucket.staples.com`
- **Node.js**: v22.x required (`engines` field enforces `>= 22`)
- **npm**: v10+ required

### Hosts File
```
127.0.0.1 localhost.staples.com
127.0.0.1 localhost.staplesadvantage.com
```

### Auth (Local)
Copy cookies from QA/Perf environment:
- DOTCOM: `SMSESSION`, `ctx-token`, `xdeviceid` → `localhost.staples.com`
- SBA: `SASESSION`, `ctx-token`, `xdeviceid` → `localhost.staplesadvantage.com`

### Workspace Linking (Local Domain Dev)
```bash
# One-time setup per domain
cd workspace-modules
git clone ssh://git@bitbucket.staples.com:7999/euf/{domain}-ui-client.git
# Add to root package.json workspaces array:
# "workspace-modules/{domain}-ui-client"
NODE_APP_INSTANCE=dotcom npm i
```

### Directory Setup (Recommended: separate per tenant)
```bash
# DOTCOM
git clone ssh://git@bitbucket.staples.com:7999/euf/nextjs-app-spa.git nextjs-app-spa-dotcom
cd nextjs-app-spa-dotcom/workspace-modules
git clone ssh://git@bitbucket.staples.com:7999/euf/{domain}-ui-client.git

# SBA
git clone ssh://git@bitbucket.staples.com:7999/euf/nextjs-app-spa.git nextjs-app-spa-sba
cd nextjs-app-spa-sba/workspace-modules
git clone ssh://git@bitbucket.staples.com:7999/euf/{domain}-ui-client.git
```

### Environment Variables
| Variable | Values | Purpose |
|----------|--------|---------|
| `NODE_APP_INSTANCE` | `dotcom`, `sba` | Tenant (defaults to dotcom) |
| `NODE_CONFIG_ENV` | `azureqa`, `azureperf`, `azureprod` | Config environment |
| `ENV_REGION` | `qe101`, `qe102`, `fe`, `ce`, `pe` | Region targeting |
| `NODE_ENV` | `development`, `production` | Node environment |
| `PORT` | `3000` (default) | Server port |

### Ports
Default is 3000. For parallel tenants, use different ports:
```bash
PORT=3001 NODE_APP_INSTANCE=sba npm run dev:sba
```
<!-- MANUAL ADDITIONS END -->
