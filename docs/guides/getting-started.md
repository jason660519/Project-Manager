---
classification: public
publish: true
reviewStatus: approved
audience: users, customers
classificationReason: End-user onboarding guide with no internal operational or sensitive content.
---

# Getting Started with Project Manager

Project Manager is an engineering dashboard that centralises your projects, dispatches work to local IDEs and AI agents, and keeps your team in sync across tools.

## Prerequisites

- **Node.js 22** and npm — Node 22 is what the repository's CI and this guide were verified with (Node 22.22.3, npm 10.9.8). `package.json` does not declare an `engines` field or ship an `.nvmrc` yet, so use Node 22 unless you are prepared to test another version yourself.
- **Rust 1.95 or later** — only needed for the Tauri desktop shell. `src-tauri/Cargo.toml` declares `rust-version = "1.95.0"`. Browser mode does not need Rust.
- On Linux, a Tauri build also needs the system packages the CI installs before `cargo check`: `libwebkit2gtk-4.1-dev`, `libappindicator3-dev`, `librsvg2-dev`, `patchelf`, `libssl-dev`.

## Installation (from source)

Project Manager is not published as a downloadable release yet — the repository currently has **no GitHub Releases and no tags**, so there is no `.dmg` installer to download. Run it from a local clone instead:

```bash
git clone https://github.com/jason660519/Project-Manager.git
cd Project-Manager
npm install
```

For AI calls in browser mode, copy the sample environment file as described in the repository README's **Browser Mode** section and fill in the provider value it documents.

## Run it

Two execution modes share the same codebase:

| Mode | Command | Opens |
|---|---|---|
| Browser mode (dev / E2E) | `npm run dev` | http://localhost (port 43187) |
| Tauri desktop app | `npm run tauri:dev` | Native desktop window (requires the Rust toolchain) |

- `./start_project_manager.sh` is a one-click wrapper that checks/installs dependencies on first run and launches the Tauri app. `./start_project_manager.sh web` starts only the Next.js server. If port 43187 is taken, `PROJECT_MANAGER_FORCE_KILL_PORT=1 ./start_project_manager.sh start` takes it over.
- `npm run tauri:build` builds a production desktop bundle on your machine (it refuses plaintext development settings in release builds).
- Browser mode proxies AI calls through the Next.js server route (`/api/anthropic`) and stores provider settings in environment variables; dispatching an agent CLI is a dry-run only. The Tauri app runs real processes and stores provider settings in the OS secure store (debug builds use a local development file).

## First Launch

1. **Add a project** — The landing page is the Projects Dashboard. Open the **Projects** sheet tab and click **Add Project** to import a local folder or a GitHub URL. Running AI Initialize on a project scans its root and writes (or updates) `.project-manager/config.json` in that project.
2. **Check your execution targets** — Adapters are **not** configured in the Settings page. They live in the project's `.project-manager/config.json` under `adapters.ides` and `adapters.agents`. The repository's own config ships with:
   - IDE: `cursor` (command `cursor`)
   - Agent CLIs: `claude-code` (command `claude`) and `codex` (command `codex`)

   The built-in registry (`lib/adapters/registry.ts`) also knows the IDEs `Trae`, `VSCode`, `Antigravity`, `Kiro`, the agent CLIs `openai-cli`, `xmux`, and the desktop app targets `codex-app` and `anthropic-app`. Each adapter's `command` must exist on your `PATH`; in Tauri mode the Task Dispatch dialog tells you whether a target is available or missing, while browser mode cannot verify local commands.
3. **Dispatch a feature** — Open the Projects Dashboard or the **Features** view, pick a feature and open **Task Dispatch**. Choose an **Execution Target** (`IDE / Editor`, `Agent CLI` or `Agent App`), then press **Dispatch** (or **Run in Project Manager** / **Open CLI in Terminal** / **Open in IDE** / **Open in App**). In the Tauri app the target is launched for real; in browser mode dispatch only produces a dry-run plan.

## Next Steps

- [Projects Dashboard](features/dashboard.md) — portfolio view, project import and per-phase feature tables
- [Workstation](features/workstation.md) — the shared WorkstationFrame layout and how features are dispatched
- [Dispatch](features/dispatch.md) — how dispatch works and which adapters exist
- [Documentation](features/documentation.md) — browse and publish project docs
