---
classification: public
publish: true
reviewStatus: approved
audience: users, customers
classificationReason: User-facing feature guide with no internal operational or sensitive content.
---

# Dispatch

Dispatch sends a feature or task from Project Manager to a local IDE, an AI agent CLI or an agent desktop app. It handles context assembly, target selection and run tracking.

## How It Works

```
Feature selected → Task Dispatch dialog → Execution target chosen → Context assembled → IDE / CLI / App launched
```

1. You open **Task Dispatch** from a feature row in the Projects Dashboard or the Features view.
2. Project Manager assembles the task context — the feature spec, the assigned AI Engineer's role prompt, reference files, skills, and any MCP servers injected for the run.
3. You choose the **Execution Target** (IDE / Editor, Agent CLI or Agent App). The dialog also lets you pick the AI Engineer, model, prompt template, workflow template or an auto-retry loop.
4. The adapter runs the target's command with its `argsTemplate` (for example `claude --cwd {root} {prompt}`) or opens the IDE/app.
5. In the Tauri app the launch is real; in browser mode dispatch produces a dry-run plan only, and local command availability cannot be verified.

## Supported Adapters

Adapters are configured per project in `.project-manager/config.json` (`adapters.ides`, `adapters.agents`) and merged with the built-in registry in `lib/adapters/registry.ts`. The dialog marks a target as **missing** when its command is not on your machine, and as **blocked** when the command is installed but disabled by the System CLI policy (enable it in Integrations Hub → Commands).

| Adapter id | Type | Command | Source |
|---|---|---|---|
| `claude-code` | Agent CLI | `claude` | Ships in the repo's `.project-manager/config.json` |
| `codex` | Agent CLI | `codex` | Ships in the repo's `.project-manager/config.json` |
| `cursor` | IDE | `cursor` | Ships in the repo's `.project-manager/config.json` |
| `Trae` | IDE | `trae` | Built-in |
| `VSCode` | IDE | `code` | Built-in |
| `Antigravity` | IDE | `antigravity` | Built-in |
| `Kiro` | IDE | `kiro` | Built-in |
| `openai-cli` | Agent CLI | `openai` | Built-in |
| `xmux` | Agent CLI | `cmux` | Built-in (`cmux` is an alias for `xmux`) |
| `codex-app` | Agent App | `open -a Codex` | Built-in; Project Manager opens the desktop app but cannot stream logs or kill it |
| `anthropic-app` | Agent App | `open -a Claude` | Built-in; same limitation as `codex-app` |

New project scaffolds (`lib/storage/createProjectScaffold.ts`) start with the IDEs `Cursor` and `VSCode` and the agent CLIs `claude-code` and `codex`. Edit the project's `.project-manager/config.json` to add, remove or re-point targets.

## Launch Options

The Task Dispatch dialog offers several ways to launch the selected target:

- **Dispatch** — hand the assembled prompt to the chosen execution target.
- **Run in Project Manager** — a PM-managed run whose logs and kill action are supported.
- **Open CLI in Terminal** — open a terminal with the prepared command line.
- **Open in IDE** / **Open in App** — open the IDE or desktop app for the task.
- **Background** — keep the dialog open while the run continues.

## Browser Mode vs Tauri App

| Capability | Browser mode | Tauri app |
|---|---|---|
| Target availability preflight | Not available | Checks the command on this machine |
| Agent CLI dispatch | Dry-run plan only | Real execution |
| PM-managed run logs and kill | Not available | Supported |
| IDE / App launch | Dry-run only | Real launch |

For the end-to-end walkthrough of adding a project and choosing your first target, see [Getting Started](../getting-started.md).
