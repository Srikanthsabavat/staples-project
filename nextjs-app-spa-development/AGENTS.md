# AGENTS.md — AI-Driven Project Management

This project uses **spec-kit** (v0.4.3) with **VS Code Copilot agents** for AI-assisted feature planning, implementation, and project governance.

---

## File Structure (No Duplicates)

Two directories serve **distinct purposes** — they are **not copies** of each other:

```
.github/
├── copilot-instructions.md      ← Global Copilot context (auto-loaded every session)
└── agents/
    └── speckit.*.agent.md (×9)  ← Agent BEHAVIOR definitions (how each agent works)

.specify/
├── memory/
│   └── constitution.md          ← Project DATA (principles, tech stack, architecture rules)
└── templates/
    ├── spec-template.md         ← Template for new feature specifications
    ├── plan-template.md         ← Template for implementation plans
    ├── tasks-template.md        ← Template for task breakdowns
    ├── checklist-template.md    ← Template for domain checklists
    └── constitution-template.md ← Template for new constitutions (placeholder tokens)
```

### Why Two "Constitution" Files Exist

| File | Role | Content |
|------|------|---------|
| `.specify/memory/constitution.md` | **The document itself** | Actual project principles, tech stack, governance rules |
| `.github/agents/speckit.constitution.agent.md` | **Instructions for updating** the document | Tells the AI how to fill template placeholders, propagate changes |

These are **not duplicates**. Think: a Word doc and the spell-checker plugin that edits it.

---

## Available Agents

Use `@speckit.{name}` in VS Code Copilot Chat to invoke:

| Command | Purpose | When to Use |
|---------|---------|-------------|
| `@speckit.specify` | Create feature spec from natural language | Starting a new feature |
| `@speckit.clarify` | Ask 5 targeted questions to refine a spec | Spec feels underspecified |
| `@speckit.plan` | Generate implementation plan + research | After spec is finalized |
| `@speckit.tasks` | Break plan into dependency-ordered tasks | After plan is approved |
| `@speckit.implement` | Execute tasks phase by phase | Ready to code |
| `@speckit.analyze` | Cross-artifact consistency check | After tasks are generated |
| `@speckit.checklist` | Generate domain-specific checklists | Pre-deploy validation |
| `@speckit.constitution` | Update project principles | Governance changes |
| `@speckit.taskstoissues` | Convert tasks to GitHub issues | Ready for backlog |

### Typical Workflow

```
@speckit.specify  →  specs/{branch}/spec.md
@speckit.plan     →  specs/{branch}/plan.md + research.md
@speckit.tasks    →  specs/{branch}/tasks.md (phased, dependency-ordered)
@speckit.implement →  Execute tasks, mark completed
@speckit.analyze  →  Validate consistency across all artifacts
```

---

## Constitution (Source of Truth)

`.specify/memory/constitution.md` is the **authoritative source** for:

- **Core principles**: Shell-first architecture, wrapper abstraction (NON-NEGOTIABLE), dual-tenant parity, perf gating
- **Technology stack**: Next.js 15, React 18, Webpack 5, Node 22, Express server
- **Domain ecosystem**: 13 `@ecuf/*-ui-client` packages, `@ecuf/common` shared library
- **Operational knowledge**: Environments, CI/CD, auth, observability
- **Governance**: Amendment rules, external team collaboration

Constitution supersedes all other docs when there's a conflict.

---

## Key Project Files

| File | Purpose |
|------|---------|
| `.github/copilot-instructions.md` | Auto-loaded Copilot context — project structure, code style, commands |
| `.specify/memory/constitution.md` | Project constitution — principles, tech stack, governance |
| `NEXT15-UPGRADE-ISSUES.md` | Combined upgrade issues — blockers, high priority, recommendations |
| `POD-TEAM-ISSUES.md` | Per-team issue breakdown with fix code (for POD team communication) |
| `UPGRADE-AUDIT.md` | Original deep audit (P0–P3 issues, per-client reports) |

---

## Maintenance Notes

- **Templates** (`.specify/templates/`) are referenced by agents at runtime. Do not delete them.
- **Removed**: `.github/prompts/` (redundant 3-line YAML stubs), `.specify/scripts/` (CLI shell scripts). This project uses Copilot agents exclusively.
