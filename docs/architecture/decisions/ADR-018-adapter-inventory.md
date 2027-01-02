# ADR-018 adapter inventory

- Status: Inventory only. This file is not an ADR and is not Accepted.
- Date: 2027-01-02
- Related decision: [ADR-018](./ADR-018-hexagonal-ports-and-adapters.md)
- Scope: current adapters, plugin kinds, and runtime entries mapped to the first Ports named by ADR-018
- Out of scope: Port interfaces, code moves, `schemaVersion` bumps, plugin marketplace design

ADR-018 says the existing `RuntimeAdapter`, built-in IDE, CLI, and app entries, and the plugin catalog are adapter implementations. They are not the architecture boundary. This inventory records where those implementations live today.

## First Port to introduce

**`DispatchPort`**.

Working dispatch already has three driven adapter classes (`LocalIDEAdapter`, `AgentAdapter`, `LocalAppAdapter`) and several driving entries (dispatch modals, chat, cron, standards gates, workflow packages). The UI and some callers still assemble vendor commands, MCP flags, and process spawn themselves. ADR-018 requires Ports around existing adapters first, then use cases inward, and requires working dispatch paths to stay until the Port path is verified.

`PluginRegistryPort` should follow immediately after `DispatchPort`. Built-in dispatch targets already include the IDEs (including `Zed`), `claude-code`, `codex`, `openai-cli`, `xmux`, `gemini`, `aider`, `opencode`, `copilot`, `muse`, `grok`, and the desktop apps. Catalog CLI plugins are merged into dispatch only when the plugin id is `hermes-agent` or `openclaw` and that plugin is enabled. `claude-code` and `codex` are already built-in adapters, so they do not need that catalog merge. That merge rule is today's `PLUGIN_AGENT_IDS` allowlist in `lib/adapters/registry.ts`; it is not a product rule that only two agents exist. Plugin kinds `mcp`, `skill`, `frontend`, and `provider` never become `RuntimeAdapter`s.

## Current RuntimeAdapter implementations

| Implementation | File | Config type | `targetKind` | Maps to |
| --- | --- | --- | --- | --- |
| `LocalIDEAdapter` | `lib/adapters/local-ide-adapter.ts` | `IDEAdapterConfig` | `ide` | `DispatchPort` |
| `AgentAdapter` | `lib/adapters/agent-adapter.ts` | `AgentAdapterConfig` | `agent-cli` | `DispatchPort` |
| `LocalAppAdapter` | `lib/adapters/local-app-adapter.ts` | `AgentAppAdapterConfig` | `agent-app` | `DispatchPort` |
| Registry | `lib/adapters/registry.ts` | merges built-ins, project config, and two plugin CLIs | mixed | `PluginRegistryPort` + `DispatchPort` |
| Command preflight | `lib/adapters/availability.ts` | host CLI inventory | n/a | `DispatchPort` (capability check) |

All three `RuntimeAdapter.execute` methods return a dry-run `command` / `args` pair. They do not spawn the process. Spawn happens later through `spawnAgent` in `lib/bridge/index.ts`.

### Built-in dispatch targets in `lib/adapters/registry.ts`

| Id | Kind | Command | Maps to |
| --- | --- | --- | --- |
| `Trae` | ide | `trae` | `DispatchPort` |
| `Cursor` | ide | `cursor` | `DispatchPort` |
| `VSCode` | ide | `code` | `DispatchPort` |
| `Antigravity` | ide | `antigravity` | `DispatchPort` |
| `Kiro` | ide | `kiro` | `DispatchPort` |
| `Zed` | ide | `zed` | `DispatchPort` |
| `codex` | agent-cli | `codex` | `DispatchPort` |
| `claude-code` | agent-cli | `claude` | `DispatchPort` |
| `openai-cli` | agent-cli | `openai` | `DispatchPort` |
| `xmux` (alias `cmux`) | agent-cli | `cmux` | `DispatchPort` |
| `gemini` | agent-cli | `gemini` | `DispatchPort` |
| `aider` | agent-cli | `aider` | `DispatchPort` |
| `opencode` | agent-cli | `opencode` | `DispatchPort` |
| `copilot` | agent-cli | `copilot` | `DispatchPort` |
| `muse` | agent-cli | `muse` | `DispatchPort` |
| `grok` | agent-cli | `grok` | `DispatchPort` |
| `codex-app` | agent-app | `open -a Codex` | `DispatchPort` |
| `anthropic-app` | agent-app | `open -a Claude` | `DispatchPort` |
| `hermes-agent` | plugin CLI, only if enabled | `.project-manager/bin/hermes` | `DispatchPort` via catalog merge |
| `openclaw` | plugin CLI, only if enabled | `.project-manager/bin/openclaw` | `DispatchPort` via catalog merge |

Project config `adapters.ides`, `adapters.agents`, and `adapters.apps` can override commands and add extra ids. That config is still a second registry beside the plugin catalog.

## Plugin kinds

Catalog types live in `lib/types/plugins.ts`. Persistence lives in `lib/storage/plugins.ts` (`schemaVersion: 2`).

| Plugin kind | Current default / storage | Runtime today | Maps to |
| --- | --- | --- | --- |
| `cli` | `claude-code`, `codex`, `hermes-agent`, `openclaw` | Built-in dispatch already includes `claude-code` and `codex`, so those catalog CLIs do not need a catalog merge. Catalog CLI plugins are injected into `listAdapters` only when the id is `hermes-agent` or `openclaw` and the plugin is enabled. That is today's `PLUGIN_AGENT_IDS` allowlist, not a two-agent product limit. | `PluginRegistryPort`; enabled dispatch CLIs also `DispatchPort` |
| `editor` | `cursor`, `vscode`, `trae`, `antigravity` | Catalog editors are not the dispatch IDE list. Dispatch IDEs come from `BUILT_IN_IDES` plus project config. | `PluginRegistryPort`; dispatch use is `DispatchPort` |
| `mcp` | `mcp-exa`, `mcp-context7`, `mcp-grep-app` | Plugins Hub can spawn via Rust `mcp_spawn`. Dispatch injects enabled stdio servers through `collectEnabledMcpServers` and vendor flags. | `PluginRegistryPort`; dispatch injection is `DispatchPort`; `env` secrets belong on `SecretPort` |
| `skill` | type exists; no default catalog rows | Integrations Hub mapper only | `PluginRegistryPort` |
| `frontend` | type exists; default list is empty | Static vendor / iframe tier in file-naming standards | `PluginRegistryPort` |
| `provider` | type exists; default list is empty because Keys view owns providers | Keys / LLM router, not the Plugins hub | `PluginRegistryPort` for catalog identity; secrets `SecretPort` |

`lib/storage/plugin-catalog-mirror.ts` writes a redacted `.project-manager/plugins.json` mirror. That is catalog persistence, so it belongs behind `PluginRegistryPort`.

## Runtime entries

| Entry | File | What it does today | Maps to |
| --- | --- | --- | --- |
| Task dispatch | `components/table/TaskDispatchModal.tsx` | Builds prompt in TS (ADR-003), calls `createRuntimeAdapterFromConfig`, then `spawnAgent`. Also injects MCP and ADR-017 file-access flags. | Driving adapter for `DispatchPort` |
| Batch dispatch | `components/table/BatchDispatchModal.tsx` | Substitutes `argsTemplate` itself and calls `spawnAgent`. Does not use `RuntimeAdapter`. | Driving adapter for `DispatchPort` |
| Chat agent dispatch | `lib/chat/chatAgent.ts` | Picks the first `agent-cli` adapter, executes dry-run, then `spawnAgent`. | Driving adapter for `DispatchPort` |
| Browser dry-run API | `app/api/bridge/execute/route.ts` | Dev-only `createRuntimeAdapter` path. | Driving adapter for `DispatchPort` |
| Main client adapter list | `app/ui/MainClient.tsx` | `listAdapters(config)` for dashboard dispatch UI. | Driving adapter; listing belongs to `PluginRegistryPort` |
| Cron | `app/ui/MainClient.tsx` and cron views | `spawnAgent` with a raw command. | Driving adapter; should go through `DispatchPort` if the command is an external runtime |
| Standards gates | `lib/companyStandards/spawnStandardsGate.ts` | `spawnAgent` for local check commands. | Driving adapter; local process launch, later `DispatchPort` |
| Workflow execution package | `lib/project-workflows/projectWorkflowExecutionPackageStore.ts` | `spawnAgent` for packaged runs. | Driving adapter for `DispatchPort` |
| Prompt task client | `app/project-progress-dashboard/task/PromptTaskClient.tsx` | `spawnAgent` from a progress-dashboard task. | Driving adapter for `DispatchPort` |
| MCP process host | Rust `mcp_spawn` / `mcp_kill` / `mcp_status_all` | Starts catalog MCP servers. | Driven adapter behind `PluginRegistryPort` or a later MCP-specific Port; not one of the six named Ports today |
| Command availability | `lib/adapters/availability.ts` | Tauri `check_command_exists` plus system CLI exposure in localStorage. Also calls `invoke()` directly, which is a bridge-discipline leak. | `DispatchPort` preflight |
| Ingestion UI | `app/ui/views/IngestionView.tsx` | Markdown via `parseMarkdown`; DOCX/XLSX via Anthropic in Tauri; mock drafts otherwise. | Driving adapter for `IngestionPort` |
| Markdown parser | `lib/ingestion/parseMarkdown.ts` | Local converter to Feature drafts. | Driven adapter for `IngestionPort` |
| Project scanner | `lib/scanner/runProjectScan.ts` | AI scan through `callAnthropic` / `callGemini` / `callOpenAICompatible`. | Ingestion-adjacent; provider calls also need `SecretPort` |
| Keys and provider secrets | `lib/keys/*`, `lib/storage/plugins.ts` `getProviderApiKey` | Renderer asks the bridge for secrets; browser mode falls back to localStorage. | `SecretPort` |
| GitHub token | `lib/bridge/index.ts` `getGithubToken` / `setGithubToken` | Keychain-backed PAT. | `SecretPort` |
| Anthropic / other LLM calls | `call_anthropic` and sibling Rust commands | ADR-004 path. | Outbound provider adapter; secrets through `SecretPort`. No named LLM Port in the first six. |
| Sessions view / bridge | `list_sessions`, `read_session`, `save_session` | Files under `.project-manager/sessions/`. | `SessionPort` |
| Workflow session scope | `lib/agent-workflows/sessionScope.ts` | Builds isolated session keys; does not persist through a Port. | `SessionPort` |
| GitHub repo / issues / poll | `fetchGithubRepo`, `fetchGithubIssues`, `startGithubPoll` | UI in `ProjectsView` and `MainClient` calls the bridge directly. | `SourceSyncPort` |
| Local project scan | `scan_projects`, `list_project_files` | Folder source, not GitHub. | Closest named Port is `SourceSyncPort`; folder scan may need a later filesystem Port |
| Integrations Hub | `lib/integrations/*` | Inventory of plugins, CLIs, skills, MCP, channels, agent runtimes. | Read model over `PluginRegistryPort`; not a Port itself |

## Mapping summary by Port

| Port | Current implementations | Gap |
| --- | --- | --- |
| `DispatchPort` | `LocalIDEAdapter`, `AgentAdapter`, `LocalAppAdapter`, registry execution helpers, `spawnAgent`, dispatch/chat/cron/gate callers | No Port. UI still owns spawn, MCP flags, and some arg assembly. `ExecutionResult` returns vendor `command` / `args`. Errors are free-text messages, not ADR-018 error codes. |
| `PluginRegistryPort` | `lib/storage/plugins.ts`, `lib/types/plugins.ts`, plugin catalog mirror, Integrations Hub mappers, `listAdapters` | Catalog and adapter registry are separate sources of truth. Most plugin kinds never become dispatch adapters. |
| `IngestionPort` | `parseMarkdown`, `IngestionView` AI/mock paths, scanner AI mapping | No Port. IngestionView talks to Anthropic by name. Binary import falls back to mock drafts. |
| `SecretPort` | `getSecret` / `setSecret`, Keys stores, GitHub PAT helpers, plugin API key helpers | No Port. Callers request raw secret values. MCP plugin `env` can hold keys. Browser mode uses localStorage. |
| `SessionPort` | session bridge commands, Sessions view, workflow session-scope helpers | No Port. Chat sessions, dispatch transcripts, and workflow node sessions are not one contract. |
| `SourceSyncPort` | GitHub fetch/poll/issues bridge commands and UI callers | No Port. UI owns GitHub token use and poll lifecycle. Snapshot vs live sync is documented, not Port-shaped. |

## Vendor leakage into core or UI

1. **Dispatch UI knows vendor commands.** `TaskDispatchModal` and `BatchDispatchModal` receive `command` / `args` and call `spawnAgent`. Batch dispatch rebuilds CLI args from `argsTemplate` without `RuntimeAdapter`.
2. **MCP injection is vendor-flag keyed.** `MCP_INJECTABLE_COMMANDS` in `lib/bridge/index.ts` hard-codes `claude` and `aider` `--mcp-config` flags. Dispatch UI calls `collectEnabledMcpServers` and `augmentArgsWithMcp`.
3. **ADR-017 file-access flags are also command-keyed** in the same dispatch path (`augmentArgsWithFileAccessPolicy`).
4. **Plugin catalog merge is id-allowlisted.** Today's `PLUGIN_AGENT_IDS` allowlist merges a catalog CLI into dispatch only when the id is `hermes-agent` or `openclaw` and the plugin is enabled. Built-in dispatch targets already include the IDEs (including `Zed`), `claude-code`, `codex`, `openai-cli`, `xmux`, `gemini`, `aider`, `opencode`, `copilot`, `muse`, `grok`, and the desktop apps. This allowlist is current registry behavior, not a product rule that only two agents exist.
5. **Built-in adapter tables hard-code vendor binaries** in core registry code: `cursor`, `code`, `zed`, `claude`, `codex`, `gemini`, `aider`, `opencode`, `copilot`, `muse`, `grok`, `open -a Codex`, and the rest.
6. **Ingestion UI names Anthropic.** `IngestionView` loads the Anthropic key and calls an AI parse path for DOCX/XLSX.
7. **GitHub sync is a UI-to-bridge vendor path.** `ProjectsView` and `MainClient` import GitHub bridge functions directly.
8. **Secrets cross into renderer helpers.** Keys and plugin storage request secret values, then pass them into provider calls. ADR-004 still holds for the Anthropic key on the Rust proxy path; the missing piece is a Port that returns handles or mediated calls instead of raw values to every caller.
9. **`availability.ts` imports `@tauri-apps/api/core` and calls `invoke()`**, bypassing `lib/bridge/index.ts`.
10. **`AgentAdapter` user messages are vendor-facing dry-run strings**, and success is reported before any process starts.
11. **Cron, standards gates, and workflow packages spawn raw commands**, so a new CLI can be launched without an adapter.
12. **Integrations Hub and file-naming Three-Tier Plugin standards** still describe vendor directories and CLI sidecars as the integration model. ADR-018 does not retire those storage rules, but new apps must still enter through a Port.

## Other gaps

- No Port interfaces, JSON Schemas, `contract_version`, offline doubles, or import-boundary tests exist.
- ADR-018 error codes (`unavailable`, `rate_limited`, `auth_error`, `no_coverage`, `adapter_error`) are not used by current adapters.
- `openai-cli` is a built-in dispatch target with no matching default catalog CLI.
- Catalog editor ids (`cursor`, `vscode`) do not match dispatch IDE ids (`Cursor`, `VSCode`).
- `Kiro` is a built-in dispatch IDE with no default catalog editor.
- MCP `sse` / `shttp` plugins are catalogued but `collectEnabledMcpServers` only emits enabled stdio servers with a command.
- Default MCP `mcp-exa` stores `EXA_API_KEY: ''` in catalog `env`.
- LLM providers (`callAnthropic`, `callGemini`, `callOpenAICompatible`) are external integrations with no named Port in the first six.
- Local filesystem config, project scan, and file watch are external I/O with no named Port in the first six.
- Channels, mobile remote, and Supabase backend profiles are later integration surfaces; they are outside this first-Port inventory except as future adapters.
- `schemaVersion` in `AGENTS.md` still says `6` while code comments say current config is `11`. That drift is unrelated to this inventory and was left unchanged.

## Recommended next implementation slice

1. Keep current dispatch working.
2. Introduce `DispatchPort` around the existing three `RuntimeAdapter` classes and `spawnAgent`.
3. Make dispatch UI, chat, batch dispatch, and other spawn callers driving adapters that call a use case, not vendor commands.
4. Introduce `PluginRegistryPort` so catalog listing and adapter listing share one driven adapter.
5. Add import-boundary tests before moving ingestion, secrets, sessions, or GitHub sync.

This inventory does not authorize those code changes. Owner review comes first.
