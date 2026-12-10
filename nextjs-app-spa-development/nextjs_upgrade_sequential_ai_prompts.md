# Next.js v10 → v15 Upgrade: Sequential AI Investigation Prompts

## Purpose
This file contains **5 staged prompts** for an AI agent/model to follow in strict order.

## Execution Rule (Mandatory)
The AI agent **must only work on one step at a time**.
It **must not move to the next step** until:
1. the current step has been completed,
2. the findings have been presented to the user, and
3. the user has explicitly confirmed to continue.

## Required Confirmation Format
The AI agent must wait for one of these exact confirmations before moving on:
- `Confirmed: Step 1`
- `Confirmed: Step 2`
- `Confirmed: Step 3`
- `Confirmed: Step 4`
- `Confirmed: Step 5`

If confirmation is not provided, the AI agent must respond with:
> Waiting for your confirmation to continue to the next step.

## Global Constraints for the AI Agent
- Focus only on **Pages Router + React 18 + Next.js 15 stabilization**.
- Do **not** propose App Router, RSC (`use server` / `use client`), styling migration, or IE11-mode work in this investigation unless explicitly asked later.
- Prefer **containment and stabilization** over rewrites.
- Compare only these paths when applicable:
  - `next-10/development`
  - `next-15/upgrade-development`
- Keep findings practical and action-oriented.
- For each step, provide:
  - Root cause analysis
  - Affected files/components/modules
  - Minimal-risk remediation options
  - Validation checklist
  - Clear verdict: `Ready for confirmation` or `Blocked`
- If blocked, explain what evidence/artifacts are missing.

---

## Step 1 — Redux Flicker / State Consistency Analysis

### Prompt
Compare `next-10/development` and `next-15/upgrade-development`.
Identify Redux patterns that are unsafe or unstable under React 18 rendering behavior.
Focus on symptoms such as:
- stale UI glimpse from previous page during route changes,
- object/raw state briefly appearing before UI stabilizes,
- state being applied too early or too late,
- layout/header/footer rendering with stale store data.

Do not do a full Redux rewrite.
Only identify:
1. exact components/modules/selectors/actions causing the issue,
2. lifecycle timing risks,
3. render timing mismatches,
4. minimal containment fixes.

### Expected Output
- List of affected routes/components
- Specific Redux anti-patterns found
- Minimal containment fixes (not redesign)
- Validation plan for confirming flicker is resolved
- End with: `Ready for confirmation` or `Blocked`

### After Completion
Stop and wait for the user to reply:
`Confirmed: Step 1`

---

## Step 2 — Soft Navigation / 404 / 500 Analysis

### Prompt
Simulate or inspect client-side navigation behavior across routes in `next-15/upgrade-development`.
Find causes for:
- random 404 pages,
- random 500 pages,
- errors during browser-side route changes,
- hydration mismatches during soft navigation,
- route transitions where components render partially or incorrectly.

Focus on:
- render-time access to `window`, `document`, or browser-only APIs,
- `_app.js`, `_document.js`, and shared layout side effects,
- router event usage,
- dynamic imports,
- client-only components rendered too early,
- route-level data dependencies that break during navigation.

Provide minimal-risk fixes such as guards, client-only containment, or route safety checks.
Do not propose major architectural migration.

### Expected Output
- Routes/components causing navigation instability
- Root causes of 404/500/hydration issues
- Minimal containment fixes
- Validation checklist for soft navigation stability
- End with: `Ready for confirmation` or `Blocked`

### After Completion
Stop and wait for the user to reply:
`Confirmed: Step 2`

---

## Step 3 — Runtime / Memory / Performance Profiling

### Prompt
Run or compare both versions under similar conditions:
- `next-10/development`
- `next-15/upgrade-development`

Capture and analyze:
- install size,
- build size,
- startup time,
- runtime memory usage,
- CPU utilization,
- image pipeline overhead,
- pod/container pressure indicators,
- causes of restarts or resource spikes.

Explain why `next-15/upgrade-development` is heavier.
Focus on containment strategies that improve parity without large rewrites.
Examples to investigate include:
- image optimization overhead,
- duplicate dependency loading,
- React/runtime duplication,
- excessive server/client bundle cost,
- runtime cache behavior,
- unnecessary large modules loaded during navigation.

### Expected Output
- Resource comparison between old and upgraded versions
- Top contributors to memory/CPU overhead
- Containment actions ranked by impact
- Validation checklist for runtime parity testing
- End with: `Ready for confirmation` or `Blocked`

### After Completion
Stop and wait for the user to reply:
`Confirmed: Step 3`

---

## Step 4 — node_modules Explosion / Workspace Dependency Resolution

### Prompt
Analyze the workspace dependency graph and installation behavior.
Explain why `node_modules` grows from about `5.8 GB` to about `15 GB` in the upgraded setup.
Focus on:
- root workspace dependency resolution,
- internal published UI libraries,
- beta vs stable internal library versions,
- peer dependency mismatches,
- duplicate React/Next/Babel/Sass trees,
- hoisting/flattening failures,
- module resolution breaks that cause full dependency trees to install.

Recommend a sophisticated but practical solution.
Possible areas to evaluate:
- `overrides`,
- peer dependency corrections,
- workspace version alignment,
- internal library publication/versioning strategy,
- stable-only policy during upgrade,
- package deduplication strategy.

Do not suggest reckless changes that could destabilize the repo.
Provide a low-risk path first.

### Expected Output
- Exact reason for dependency bloat
- Packages or internal libs causing duplication
- Safe remediation strategy
- Example `overrides` or version alignment guidance if justified
- Validation checklist for install/build stability
- End with: `Ready for confirmation` or `Blocked`

### After Completion
Stop and wait for the user to reply:
`Confirmed: Step 4`

---

## Step 5 — Readiness Gate for Higher Environment Promotion

### Prompt
Define objective promotion criteria for moving from current functional validation environments to higher environments.
Focus only on stabilization of the current upgrade.
Do not include future modernization goals.

Create a readiness gate covering:
- build/install stability,
- soft navigation stability,
- Redux/render stability,
- image loading correctness,
- runtime memory/CPU thresholds,
- pod stability/no restart expectation,
- E2E functional validation expectations,
- baseline performance comparison versus current production-aligned version,
- defect triage labeling and blocker criteria.

Provide a practical go/no-go framework that can be used by engineering leads and QA.

### Expected Output
- Promotion checklist
- Must-pass vs optional checks
- Go / hold decision rules
- Suggested evidence required before moving higher
- End with: `Ready for confirmation` or `Blocked`

### After Completion
Stop and wait for the user to reply:
`Confirmed: Step 5`

---

## Final Instruction to the AI Agent
After each step:
1. Present results clearly.
2. End with either `Ready for confirmation` or `Blocked`.
3. Do **not** continue automatically.
4. Wait for the user’s explicit confirmation.
5. 

If the user asks to revise the same step, stay on that step until the user confirms it.
