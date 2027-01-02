# Architecture Decision Records (ADR)

> **Created Date**: 2026-05-12
> **Created By**: GitHub Copilot
> **Last Modified**: 2027-01-02
> **Modified By**: Grok
> **Version**: 1.6
> **Document Type**: Architecture / ADR Index

---

## Overview

This directory is the ADR index for the Project Manager project. ADR-001 through ADR-017 remain here as `docs/architecture/ADR-*.md`. New ADRs, starting with ADR-018, live in [`docs/architecture/decisions/`](./decisions/) and follow the company ADR template.

ADRs document important technical decisions, the context that led to them, and the reasoning behind the choice. They serve as a historical record of how the project's architecture has evolved.

**此目錄是 Project Manager 專案的 ADR 索引。ADR-001 到 ADR-017 仍留在這裡，路徑為 `docs/architecture/ADR-*.md`。新的 ADR（從 ADR-018 起）放在 [`docs/architecture/decisions/`](./decisions/)，並使用公司 ADR 模板。**

ADR 記錄重要的技術決策、背景和決策理由，作為專案架構演進的歷史紀錄。

---

## ADRs Index

| # | Title | Status | Date | Summary |
|---|-------|--------|------|---------|
| [001](./ADR-001-tauri-selection.md) | Tauri Selection | Accepted | 2026-05-12 | Choose Tauri v2 + Next.js over Electron for desktop shell |
| [002](./ADR-002-schema-versioning.md) | Schema Versioning | Accepted | 2026-05-12 | Implement versioning strategy for `.project-manager.json` |
| [003](./ADR-003-prompt-assembly.md) | Prompt Assembly | Accepted | 2026-05-12 | Keep prompt template logic in TypeScript frontend |
| [004](./ADR-004-api-call-security.md) | API Call Security | Accepted | 2026-05-12 | Route all API calls through Rust bridge for security |
| [005](./ADR-005-beta-testing.md) | Beta Testing Strategy | Accepted | 2026-05-12 | Use AI personas for MVP testing instead of real users |
| [006](./ADR-006-schema-v2-sync-fields.md) | Schema v2 Sync Fields | Accepted | 2026-05-12 | Add stable identity and audit fields for future sync |
| [007](./ADR-007-schema-v3-project-progress-fields.md) | Schema v3 Project-Progress Phase Fields | Accepted | 2026-05-17 | Add lifecycle phase fields for the project-progress dashboard |
| [008](./ADR-008-dashboard-folder-consolidation.md) | Dashboard Folder Consolidation | Accepted | 2026-05-19 | Use `.project-manager/` as the canonical dashboard artifact folder |
| [009](./ADR-009-schema-v5-feature-readme-path.md) | Schema v5 Feature README Path | Accepted | 2026-05-19 | Split README file pointers from human-authored notes |
| [010](./ADR-010-documentation-site-static-sync.md) | Documentation Site Static Sync | Accepted | 2026-05-23 | Generate `/documentation` routes from the repo `docs/` tree before static export |
| [011](./ADR-011-schema-v6-located-section.md) | Schema v6 Located Section Rename | Accepted | 2026-05-24 | Rename `locatedPage` to `locatedSection` with backward-compatible migration |
| [012](./ADR-012-schema-v8-engineer-cron.md) | Schema v8 Engineer Cron Dispatch | Accepted | 2026-05-24 | Add scheduled engineer dispatch action type and cron observability fields |
| [013](./ADR-013-agent-workflow-dag-control-plane.md) | Agent Workflow DAG Control Plane | Accepted | 2026-05-28 | Define multi-agent workflow DAG templates, runtime adapter boundary, and per-agent session isolation |
| [015](./ADR-015-mobile-voice-remote-control.md) | Mobile Voice Remote Control | Proposed | 2026-06-04 | Treat the mobile app as a desktop-owned voice remote control with canonical intents, guarded execution, and channel-first validation |
| [016](./ADR-016-supabase-cloud-control-plane-and-developer-runner.md) | Supabase-compatible Control Plane and Developer Runner | Proposed | 2026-06-04 | Support local-files, local Docker Supabase, self-hosted Supabase, and Supabase Cloud profiles while keeping Rust/Tauri as the local Developer Runner |
| [018](./decisions/ADR-018-hexagonal-ports-and-adapters.md) | Hexagonal Ports and Adapters | Accepted | 2027-01-02 | Rebuild Project Manager as a hexagonal system so third-party apps integrate through versioned Ports |

## Architecture Sources

| Document | Purpose |
|---|---|
| [architecture-overview.md](./architecture-overview.md) | System data flow, runtime modes, and current implementation map |

---

## How to Add a New ADR

New ADRs follow the company ADR standard and template. Do not move ADR-001 through ADR-017.

1. Create a new file: `docs/architecture/decisions/ADR-NNN-kebab-title.md`
2. Copy the company template below (`company-governance/templates/adr/ADR-template.md`)
3. Fill in the sections. Use `Proposed` until the decision is accepted.
4. Add an entry to the index table above, linking to `./decisions/ADR-NNN-kebab-title.md`
5. Do not edit the decision text of an Accepted ADR. To change a decision, write a new ADR that supersedes it.
6. Commit with message: `[Author] docs(architecture): add ADR-NNN`

Company standard: `company-governance/standards/adr-standard.md`

### ADR Template

```markdown
# ADR-NNN: <decision title>

- Status: Proposed <!-- Proposed | Accepted | Superseded by ADR-XXX | Deprecated -->
- Date: YYYY-MM-DD
- Deciders: <names>

## Context

What problem are we solving? What constraints apply (technical, schedule, team, existing contracts)? Why decide now?

## Decision

What we decided to do. Use active, affirmative sentences: "We will …".

## Consequences

Benefits, costs, risks, and follow-up work. Record both positive and negative effects.

## Alternatives considered

- **Option A** — why it was not chosen.
- **Option B** — why it was not chosen.

## References

- Links to related PRs, issues, documents, and standards.
```

---

## Status Legend

- **Proposed**: Under discussion, not yet approved
- **Accepted**: Approved and being implemented
- **Superseded**: Replaced by a newer ADR
- **Deprecated**: No longer valid or relevant

---

## 修改歷史

| Date       | Version | Modified By    | Changes                    |
| ---------- | ------- | -------------- | -------------------------- |
| 2026-05-12 | 1.0     | GitHub Copilot | Initial ADR index creation |
| 2026-05-15 | 1.1     | Codex          | Added ADR-006 to index |
| 2026-05-19 | 1.2     | Codex          | Added ADR-007 through ADR-009 to index |
| 2026-05-24 | 1.3     | Codex          | Added ADR-011 to index |
| 2026-05-28 | 1.4     | Codex          | Added ADR-012 and ADR-013 to index |
| 2027-01-02 | 1.6     | Grok           | Point new ADRs at `docs/architecture/decisions/` and the company template; keep ADR-001 through ADR-017 in place |

---

> See also: [File Naming Standards](../file-naming-standards.md)
