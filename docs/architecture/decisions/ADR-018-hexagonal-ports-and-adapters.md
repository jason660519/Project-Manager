# ADR-018: Hexagonal architecture with ports and adapters for third-party plugins

- Status: Accepted
- Date: 2027-01-02
- Deciders: Jason

## Context

Project Manager is being rebuilt so it can orchestrate work across disciplines and plug in third-party apps, IDEs, agent CLIs, MCP servers, and other runtimes. The current shape already has adapters and a plugin catalog, but the core still knows too much about specific commands, plugin kinds, and local process launch. That makes a new third-party app a core change, not a plugin.

The company Ports and Adapters rule lives in `aiyo-engine/AGENTS.md` (`Third-Party Integration Standard`). That rule is the principle source: core business logic must not bind to a vendor, and every external platform, SDK, CLI, or app integrates through a versioned Port. Project Manager is a Tauri and Next.js desktop product, so it will not copy AIYO's Python package layout.

On 2027-01-01 the owner decided to write this Project-Manager ADR instead of adopting the AIYO engine document as-is. On 2027-01-02 the owner decided this ADR must use the company ADR template and live at `docs/architecture/decisions/`.

Constraints that stay in force:

- ADR-003: prompt assembly stays in TypeScript.
- ADR-004: secrets and outbound API calls stay behind the Rust bridge.
- ADR-013: worker runtimes stay behind an adapter boundary; workflow definitions do not store raw secrets.
- ADR-002: any breaking config change still bumps `schemaVersion`.

Existing ADR-001 through ADR-017 remain in `docs/architecture/`. This ADR does not move those files.

## Decision

We will rebuild Project Manager as a hexagonal system.

We will keep domain code, use cases, Ports, and adapters separate. Domain code owns the canonical project model, work packages, dispatch intent, and plugin capability rules. Domain code will not import vendor SDKs, Tauri APIs, CLI commands, or UI components.

We will make Ports the only way use cases reach the outside. Each Port is a typed interface plus a versioned JSON Schema, with `contract_version` as `MAJOR.MINOR.PATCH`.

We will keep ingest, triage, plan, dispatch, review, and report in use cases. Use cases call Ports. They will not call Cursor, Codex, Claude, GitHub, MCP, or any third-party app directly.

We will implement Ports with driven adapters for IDE, agent CLI, agent app, MCP, provider, skill, frontend plugin, filesystem, GitHub, and future third-party apps. The UI, Tauri commands, and local automation entry points are driving adapters. They call use cases and will not contain vendor logic.

We will allow a third-party app to enter only by registering a Port implementation. It will not import domain internals, write canonical project JSON, or reach secrets except through the approved secret Port.

We will keep vendor fields inside the adapter and convert them to the Project Manager schema before they cross the Port. Results separate success from failure and carry a structured `error`. Errors map to `unavailable`, `rate_limited`, `auth_error`, `no_coverage`, or `adapter_error`.

We will require every new external integration to ship, in the same change, a Port, a schema, an adapter, an offline double, and unit tests that prove no vendor field crosses the Port.

We will treat the existing `RuntimeAdapter`, built-in IDE, CLI, and app entries, and the plugin catalog as adapter implementations. They are not the architecture boundary.

We will adopt the Ports and Adapters principles. We will not adopt AIYO Python paths such as `packages/All_Countries_Shared`.

Follow-up design will define these initial Ports: `DispatchPort`, `PluginRegistryPort`, `IngestionPort`, `SecretPort`, `SessionPort`, and `SourceSyncPort`.

## Consequences

New third-party apps become adapter work, not core rewrites. UI and Tauri commands become driving adapters. ADR-003, ADR-004, and ADR-013 remain valid and sit inside this boundary.

The cost is a staged rebuild. Ports must be introduced around existing adapters first, then use cases move inward. Working dispatch paths stay until the Port path is verified.

The plugin catalog and `RuntimeAdapter` can drift apart unless the catalog becomes a driven adapter behind `PluginRegistryPort`. Secrets can leak into plugin config unless adapters request secrets through `SecretPort` and catalogs store references, not raw keys. A breaking contract or config change still needs an ADR-002 version bump and migration.

This ADR does not itself move code, bump `schemaVersion`, accept a plugin marketplace design, or relocate ADR-001 through ADR-017.

Follow-up work must inventory current adapters, name the first Ports, and add import-boundary tests. Implementation PRs link back to this ADR.

## Alternatives considered

- **Adopt `aiyo-engine/AGENTS.md` as the Project-Manager standard.** Rejected by owner decision on 2027-01-01. The principle is right; the Python package layout and AIYO jurisdiction layers are not.
- **Keep the current adapter registry and plugin catalog without Ports.** Rejected. New third-party apps would keep leaking vendor commands and plugin kinds into core and UI.
- **Use only Tauri's native plugin system.** Rejected as the whole architecture. Tauri plugins can host native capabilities, but they do not define Project Manager domain Ports, schema versioning, or anti-corruption for third-party apps.
- **Keep this ADR in the old Project-Manager template under `docs/architecture/`.** Rejected by owner decision on 2027-01-02. New ADRs follow the company template and `docs/architecture/decisions/`.

## References

- Company ADR standard: `company-governance/standards/adr-standard.md`
- Company ADR template: `company-governance/templates/adr/ADR-template.md`
- Company principle: `aiyo-engine/AGENTS.md`, Third-Party Integration Standard (Ports and Adapters)
- `docs/architecture/architecture-overview.md`
- `docs/architecture/ADR-002-schema-versioning.md`
- `docs/architecture/ADR-003-prompt-assembly.md`
- `docs/architecture/ADR-004-api-call-security.md`
- `docs/architecture/ADR-013-agent-workflow-dag-control-plane.md`
- `lib/adapters/registry.ts`
- `lib/types/plugins.ts`
