---
classification: public
publish: true
reviewStatus: approved
audience: users, customers
classificationReason: User-facing feature guide with no internal operational or sensitive content.
---

# Workstation

"Workstation" is not a separate route in Project Manager. It is the shared page layout used by the main views, implemented in `components/layout/WorkstationFrame.tsx`: a full-height header and sheet body above an Excel-style strip of bottom sheet tabs. The Projects Dashboard, Engineers, Settings, Keys, Integrations Hub, Logs and the other main surfaces are all built on this frame.

> Earlier versions of this page described a standalone Workstation view with its own task table, a `D` shortcut and a sidebar Dispatch panel. No such view, shortcut or sidebar panel exists in the current codebase — task dispatch is opened from the Projects Dashboard and the Features view.

## Layout

| Region | What it does |
|---|---|
| Header | View title, global actions (search, filters, export) and status badges |
| Body | The full-height sheet for the active tab |
| Bottom sheet tabs | Excel-style tabs that switch sheets in place without re-rendering the header |

## Dispatching a Task

1. Open the **Projects Dashboard** (or the **Features** view) and find the feature row you want to run.
2. Open **Task Dispatch** from that row's dispatch action.
3. Pick an **Execution Target** — targets are grouped into **IDE / Editor**, **Agent CLI** and **Agent App**.
4. Choose how to launch it: **Dispatch**, **Run in Project Manager** (PM-managed run with logs and kill), **Open CLI in Terminal**, **Open in IDE** or **Open in App**, optionally in the **Background**.
5. Confirm. In the Tauri app the target is launched for real; in browser mode dispatch is a dry-run plan.

## Execution targets

Targets come from the project's `.project-manager/config.json` (`adapters.ides`, `adapters.agents`) merged with the built-in adapter registry. The repository's own config ships with:

| Adapter id | Type | Command |
|---|---|---|
| `cursor` | IDE | `cursor` |
| `claude-code` | Agent CLI | `claude` |
| `codex` | Agent CLI | `codex` |

The built-in registry (`lib/adapters/registry.ts`) additionally provides `Trae` (`trae`), `VSCode` (`code`), `Antigravity` (`antigravity`), `Kiro` (`kiro`), `openai-cli` (`openai`), `xmux` (`cmux`), and the app targets `codex-app` and `anthropic-app`. A target is only usable when its command is installed on the machine (Tauri mode preflights this; browser mode cannot).

## Filtering and Search

Views built on the WorkstationFrame provide their own toolbar. The Projects Dashboard tables, for example, support search, alignment, frozen rows and columns, hidden rows and saved column-width presets, with per-phase preferences stored in the browser's `localStorage`.
