---
classification: public
publish: true
reviewStatus: approved
audience: users, customers
classificationReason: Public landing page for the Project Manager docs site.
layout: home

hero:
  name: Project Manager
  text: Cross-project engineering dashboard
  tagline: Ingest specs, normalise them with AI, dispatch work to your IDEs and agents — all from one Tauri desktop shell.
  actions:
    - theme: brand
      text: Getting Started
      link: /getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/jason660519/Project-Manager

features:
  - title: xmux Workspace
    details: Tile terminals and project pages into independent blocks — split, resize, and tab them like tmux without leaving the app.
    link: /features/xmux
  - title: Unified Dispatch
    details: Hand off tasks to Cursor, Codex, Claude, or any registered agent via a single guarded execution flow.
    link: /features/dispatch
  - title: Pain Points & Solutions
    details: Scenario-driven walkthroughs that map common engineering pain points to Project Manager workflows, with step-by-step implementation flows.
    link: /solutions/
  - title: Documentation Hub
    details: Browse every shipped guide directly inside the app. Stays in sync with this site.
    link: /features/documentation
---

## Product Showcase

Project Manager is a desktop shell for planning, dispatching, and tracking work across projects, IDE sessions, and AI agents. The screens below are captured from the application running locally in browser mode with its bundled sample project, so every screen reflects the real interface rather than a mockup.

### Project Progress Dashboard

![Project Progress Dashboard with feature rows, progress bars, status selectors, dependency columns and dispatch controls](./images/showcase/dashboard-development.png)

*Projects Dashboard → Desktop App Development: overall progress, per-feature status, dependency columns, and dispatch controls in a single sheet. Columns can be shown or hidden from the toolbar to match your workflow.*

### Documentation Hub

![Documentation Hub with folder tree, document list, rendered Markdown preview and sync summary](./images/showcase/documentation-hub.png)

*The Documentation Hub reads Markdown from the project, groups it by folder, and labels every entry as public, internal, or restricted so only public pages are proposed for publishing.*

### AI SDKs

![AI SDKs catalogue listing Anthropic Claude models with provider tabs along the bottom](./images/showcase/ai-sdks.png)

*AI SDKs keeps the provider and model catalogue in one place — Anthropic, OpenAI, Gemini, DeepSeek, Grok, and others — with per-model type, limits, and sampling defaults.*

[See the full showcase — including Progress Templates and the AI Assistants Control Console →](/showcase)
