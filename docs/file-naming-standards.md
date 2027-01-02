# Project Manager File Naming and Archiving Standards

> **Created Date**: 2026-05-12
> **Created By**: GitHub Copilot
> **Last Modified**: 2027-01-02
> **Modified By**: Grok
> **Version**: 1.10
> **Document Type**: Technical Documentation
> **Alignment Scope**: Company AI App Standards, Project Manager, SayDo

---

## English Version

## 1. Core Principles

1. Use English-only filenames and directory names for source code, docs, scripts, and config.
2. Use kebab-case for Markdown docs unless a framework convention or ADR pattern requires another shape.
3. Keep docs in role-based folders so engineers know where a new document belongs before writing it.
4. Preserve meaningful history by archiving deprecated docs instead of deleting them.
5. Use repo-local ADRs for intentional deviations from company standards.
6. Keep Project Manager and SayDo aligned: the same document role should use the same folder and filename pattern in both repos.

## 2. Source File Naming

| Type | Rule | Example |
| --- | --- | --- |
| React component | PascalCase | `TaskDispatchModal.tsx` |
| TypeScript utility | camelCase | `promptBuilder.ts` |
| Hook | camelCase with `use` prefix | `useAgentStatus.ts` |
| Rust module | snake_case | `process_manager.rs` |
| Shell script | kebab-case or snake_case, keep extension | `docs-governance-check.sh` |
| Config | kebab-case or ecosystem convention | `next.config.mjs` |

## 3. Documentation Naming

| Document Type | Folder | Filename Rule | Example | Visibility |
| --- | --- | --- | --- | --- |
| User-facing guide or tutorial | `docs/guides/` | English kebab-case | `getting-started.md` | **public** |
| Product strategy, PRD, comparison, feature plan | `docs/product/` | English kebab-case | `competitive-analysis.md` | **internal** |
| Engineering spec or runbook | `docs/engineering/` | English kebab-case | `runtime-bridge.md` | internal |
| UI/design guidance | `docs/design/` | English kebab-case | `shared-ai-desktop-style.md` | public |
| Architecture decision | `docs/architecture/` for ADR-001 through ADR-017; `docs/architecture/decisions/` for new ADRs | `ADR-###-kebab-case.md` | `ADR-006-schema-v2-sync-fields.md`, `ADR-018-hexagonal-ports-and-adapters.md` | internal |
| Project progress or handoff report | `docs/project-process/` | `YYYY-MM-DD-kebab-case.md` | `2026-05-15-technical-documentation-update.md` | internal |
| Deprecated document | `docs/archive/` | `archived-YYYYMMDD-kebab-case.md` | `archived-20260512-adr-tauri.md` | internal |

## 4. Project Manager Feature Artifact Naming

Feature-owned Project Manager artifacts live under `.project-manager/features/<feature-id>/`.

| Artifact | Filename | Config Field | Purpose |
| --- | --- | --- | --- |
| Feature overview | `README.md` | `feature.readmePath` | Human overview shown/opened from the dashboard. |
| Feature spec | `feature-spec.md` | `feature.paths.spec` | Detailed implementation/product spec. |
| TDD spec | `tdd-spec.md` | `feature.paths.tdd` | Test-first acceptance and regression plan. |
| Debug retrospective | `debug-retro.md` | `feature.paths.debugRetro` | Standardized reproduction, root cause, fix, verification, and lessons from expensive debugging sessions. |
| Test scenario map | `test-scenarios.md` | `feature.paths.testScenarios` | Real user paths translated into unit, integration, and E2E coverage candidates. |
| Development log | `dev-log.md` | `feature.paths.developmentLogSummaryFolder` points to the folder | Feature-local work history. |

Rules:

1. `feature.notes` is short text only; never store a file path there.
2. `feature.readmePath` is the canonical README pointer.
3. `feature.paths.spec` is for an actual spec file, not the README.
4. Feature IDs use stable uppercase IDs such as `F01`, `F02`, `F11`; do not rename the folder to match a changing feature title.
5. Dashboard tables display fixed document labels (`README.md`, `feature-spec.md`, `tdd-spec.md`, `debug-retro.md`, `test-scenarios.md`, `dev-log.md`) instead of raw paths; the full path belongs in the link tooltip/title only.
6. Dashboard Markdown document links open in the right-side document panel. They must not rely on the OS default Markdown application.

## 5. Folder Conventions

Project Manager and SayDo use the same folder meanings:

```text
docs/
├── architecture/       # ADR index, ADR-001 through ADR-017, overview (internal)
│   └── decisions/      # New ADRs using the company template          (internal)
├── archive/            # Deprecated docs only                          (internal)
├── design/             # UI/design system and design briefs            (public)
├── engineering/        # Engineering specs, command contracts, runbooks (internal)
├── guides/             # User-facing app guides and tutorials          (public)
├── product/            # Product strategy, PRDs, comparisons — INTERNAL (internal)
└── project-process/    # Progress reports, handoffs, daily/weekly logs (internal)
```

No product, engineering, design, or architecture overview documents should live in the repo root or `docs/` root. Root-level `docs/*.md` files are reserved for repository-wide governance documents only, such as this file.

## 6. Documentation Layout

Root technical docs under `docs/` should use bilingual block layout:

```markdown
# Title

> metadata ...

## English Version

### 1. ...

## 中文版本

### 1. ...
```

Subfolder docs may be English-only when they are implementation contracts, but filenames remain English.

## 7. Archiving Policy

Archive instead of deleting when a document has historical or decision value.

Use this process:

1. Move the old file to `docs/archive/`.
2. Rename it to `archived-YYYYMMDD-kebab-case.md`.
3. Add a short note at the top explaining why it was archived and what replaces it.
4. Update all indexes and incoming links.
5. If the document was replaced by a new architecture decision, link to the ADR.

Use deletion only for generated output, empty placeholders, accidental duplicates, or files with no project value.

## 8. Root Directory Rules

Allowed root Markdown files:

| File | Purpose |
| --- | --- |
| `README.md` | Project entry point |
| `AGENTS.md` | AI engineer instructions |
| `CLAUDE.md` | Claude/Codex engineer hints |
| `GEMINI.md` | Gemini developer instructions |
| `DESIGN.md` | UI implementation guide |

Avoid adding new root docs. Put new material in the role-based `docs/` folder.

## 9. Quality Gates

Run before merging docs changes:

```bash
npm run docs:check
npm run standards:check
```

The Project Manager docs checker validates:

- filename safety
- repo-local docs layout and bilingual section order where applicable
- English block before Chinese block
- mixed-language heading patterns

## 11. Three-Tier Plugin and Vendor Standards

All external integrations and plugins must strictly follow our Three-Tier Plugin Architecture to safeguard performance, safety, and upgradeability. Do not place packages arbitrary inside the workspace.

| Integration Tier | Allowed Directory | Execution Mode | Example |
| --- | --- | --- | --- |
| **Tier 1**: Static UI Plugins | `/public/vendor/<plugin-name>/` | Sandboxed `<iframe>` or async script tags | `/public/vendor/mermaid/` |
| **Tier 2**: Native Binaries / CLIs | `/.project-manager/bin/` | Spawns sidecars/child processes via Tauri's Rust core | `openclaw`, `hermes` |
| **Tier 3**: TypeScript Adapters | `/lib/adapters/` | ES Module `import` compiled at build time | `local-ide-adapter.ts` |

## 10. Change History

| Date | Version | Modified By | Changes |
| --- | --- | --- | --- |
| 2027-01-02 | 1.10 | Grok | New ADRs live under `docs/architecture/decisions/`; ADR-001 through ADR-017 stay in `docs/architecture/` |
| 2026-05-26 | 1.9 | Codex | Added debug-retro.md and test-scenarios.md as standard feature artifacts |
| 2026-05-21 | 1.8 | Gemini Agent | Added GEMINI.md to root directory rules |
| 2026-05-21 | 1.7 | AI Agent | Added Three-Tier Plugin and Vendor standards |
| 2026-05-19 | 1.6 | Codex | Added Project Manager feature artifact naming rules for README, spec, TDD spec, and dev log |
| 2026-05-15 | 1.5 | Codex | Aligned Project Manager and SayDo folder roles, archive policy, and product-doc location rules |
| 2026-05-15 | 1.4 | Codex | Added engineering, design, and project-process folders to repo convention map |
| 2026-05-12 | 1.3 | GitHub Copilot | Added governance fix script workflow |
| 2026-05-12 | 1.2 | GitHub Copilot | Refactored into separated bilingual blocks |
| 2026-05-12 | 1.1 | GitHub Copilot | Added bilingual layout policy |
| 2026-05-12 | 1.0 | GitHub Copilot | Initial version |

---

## 中文版本

## 1. 核心原則

1. Source code、docs、scripts、config 的檔案與資料夾名稱一律使用英文。
2. Markdown 文件預設使用 kebab-case，除非框架慣例或 ADR 格式另有要求。
3. 文件依角色放入固定資料夾，讓工程師在寫新文件前就知道該放哪裡。
4. 有歷史或決策價值的舊文件要歸檔，不直接刪除。
5. 若刻意偏離公司標準，使用 repo-local ADR 記錄。
6. Project Manager 與 SayDo 對齊：同一種文件角色，在兩個 repo 使用同一套資料夾與檔名規則。

## 2. Source File 命名

| 類型 | 規則 | 範例 |
| --- | --- | --- |
| React component | PascalCase | `TaskDispatchModal.tsx` |
| TypeScript utility | camelCase | `promptBuilder.ts` |
| Hook | camelCase + `use` 前綴 | `useAgentStatus.ts` |
| Rust module | snake_case | `process_manager.rs` |
| Shell script | kebab-case 或 snake_case，保留副檔名 | `docs-governance-check.sh` |
| Config | kebab-case 或生態系慣例 | `next.config.mjs` |

## 3. 文件命名

| 文件類型 | 資料夾 | 檔名規則 | 範例 | 可見性 |
| --- | --- | --- | --- | --- |
| 使用者導向指南、教學 | `docs/guides/` | 英文 kebab-case | `getting-started.md` | **public** |
| 產品策略、PRD、比較報告、feature plan | `docs/product/` | 英文 kebab-case | `competitive-analysis.md` | **internal** |
| 工程規格或 runbook | `docs/engineering/` | 英文 kebab-case | `runtime-bridge.md` | internal |
| UI/design guidance | `docs/design/` | 英文 kebab-case | `shared-ai-desktop-style.md` | public |
| Architecture decision | ADR-001 到 ADR-017 放在 `docs/architecture/`；新 ADR 放在 `docs/architecture/decisions/` | `ADR-###-kebab-case.md` | `ADR-006-schema-v2-sync-fields.md`、`ADR-018-hexagonal-ports-and-adapters.md` | internal |
| 專案進度或 handoff report | `docs/project-process/` | `YYYY-MM-DD-kebab-case.md` | `2026-05-15-technical-documentation-update.md` | internal |
| 過時文件 | `docs/archive/` | `archived-YYYYMMDD-kebab-case.md` | `archived-20260512-adr-tauri.md` | internal |

## 4. Project Manager Feature Artifact 命名

Project Manager 管理的 feature artifacts 固定放在 `.project-manager/features/<feature-id>/`。

| Artifact | 檔名 | Config 欄位 | 用途 |
| --- | --- | --- | --- |
| Feature overview | `README.md` | `feature.readmePath` | Dashboard 開啟的人讀 overview。 |
| Feature spec | `feature-spec.md` | `feature.paths.spec` | 詳細實作或產品規格。 |
| TDD spec | `tdd-spec.md` | `feature.paths.tdd` | Test-first acceptance 與 regression plan。 |
| Debug retrospective | `debug-retro.md` | `feature.paths.debugRetro` | 高成本 debug 的復現、根因、修復、驗證與經驗沉澱。 |
| Test scenario map | `test-scenarios.md` | `feature.paths.testScenarios` | 將真實使用者路徑轉成 unit、integration、E2E 覆蓋候選。 |
| Development log | `dev-log.md` | `feature.paths.developmentLogSummaryFolder` 指向資料夾 | Feature-local 工作紀錄。 |

規則：

1. `feature.notes` 只放短文字，不可存檔案路徑。
2. `feature.readmePath` 是 README 的唯一標準指標。
3. `feature.paths.spec` 只放真正 spec，不放 README。
4. Feature ID 使用穩定大寫 ID，例如 `F01`、`F02`、`F11`；不要因 feature title 變動就改資料夾名稱。
5. Dashboard table 只顯示固定文件 label（`README.md`、`feature-spec.md`、`tdd-spec.md`、`debug-retro.md`、`test-scenarios.md`、`dev-log.md`），不顯示 raw path；完整路徑只放在 link tooltip/title。
6. Dashboard Markdown 文件連結從右側文件面板開啟，不依賴作業系統預設 Markdown app。

## 5. 資料夾慣例

Project Manager 與 SayDo 使用相同資料夾語意：

```text
docs/
├── architecture/       # ADR 索引、ADR-001 到 ADR-017、overview           (internal)
│   └── decisions/      # 使用公司模板的新 ADR                            (internal)
├── archive/            # Deprecated docs only                            (internal)
├── design/             # UI/design system and design briefs              (public)
├── engineering/        # Engineering specs, command contracts, runbooks  (internal)
├── guides/             # 使用者導向指南與教學                             (public)
├── product/            # 產品策略、PRD、比較報告 — 僅限內部               (internal)
└── project-process/    # Progress reports, handoffs, daily/weekly logs   (internal)
```

產品、工程、設計或 architecture overview 文件不應放在 repo root 或 `docs/` root。`docs/*.md` 根層只保留全 repo governance 文件，例如本文件。

## 6. 文件版型

全 repo governance 文件應使用雙語分層：

```markdown
# 標題

> metadata ...

## English Version

### 1. ...

## 中文版本

### 1. ...
```

子資料夾內的實作 contract 可使用英文-only，但檔名仍要是英文。

## 7. 歸檔規則

有歷史或決策價值的文件應歸檔，不直接刪除。

流程：

1. 將舊文件移到 `docs/archive/`。
2. 改名為 `archived-YYYYMMDD-kebab-case.md`。
3. 在檔案開頭加簡短說明，指出為何歸檔與替代文件。
4. 更新所有索引與 incoming links。
5. 若該文件被新的 architecture decision 取代，連到對應 ADR。

只有 generated output、空 placeholder、誤建重複檔、或沒有專案價值的檔案才直接刪除。

## 8. 根目錄規則

允許的根目錄 Markdown：

| 檔案 | 用途 |
| --- | --- |
| `README.md` | 專案入口 |
| `AGENTS.md` | AI engineer instructions |
| `CLAUDE.md` | Claude/Codex engineer hints |
| `GEMINI.md` | Gemini developer instructions |
| `DESIGN.md` | UI implementation guide |

避免新增根目錄文件。新內容應放到 role-based `docs/` 資料夾。

## 9. 品質檢查

Docs change 合併前執行：

```bash
npm run docs:check
npm run standards:check
```

Project Manager docs checker 會檢查：

- 檔名安全性
- repo-local docs layout 與適用文件的雙語區塊順序
- English block 是否在 Chinese block 前
- 是否有混合語言 heading pattern

## 11. 三維度外掛與第三方資源標準

所有外部整合和外掛程式必須嚴格遵循我們制定的「三維度外掛架構」，以保障效能、安全隔離與升級防污染。嚴禁在工作區隨意放置安裝包或執行檔。

| 整合維度 | 允許存放目錄 | 執行模式 | 範例 |
| --- | --- | --- | --- |
| **第一維度**：前端靜態外掛 | `/public/vendor/<plugin-name>/` | 安全沙盒 `<iframe>` 或動態 Script 標籤 | `/public/vendor/mermaid/` |
| **第二維度**：本機執行檔 / CLIs | `/.project-manager/bin/` | 由 Tauri Rust 核心作為 Sidecar 背景呼叫與執行 | `openclaw`, `hermes` |
| **第三維度**：TypeScript 適配器 | `/lib/adapters/` | ES 模組於主專案編譯期編譯整合並調用 | `local-ide-adapter.ts` |

## 10. 修改歷史

| 日期 | 版本 | 修改者 | 變更 |
| --- | --- | --- | --- |
| 2027-01-02 | 1.10 | Grok | 新 ADR 放在 `docs/architecture/decisions/`；ADR-001 到 ADR-017 仍留在 `docs/architecture/` |
| 2026-05-26 | 1.9 | Codex | 新增 debug-retro.md 與 test-scenarios.md 為標準 feature artifacts |
| 2026-05-21 | 1.8 | Gemini Agent | 於根目錄規則新增 GEMINI.md 規範 |
| 2026-05-21 | 1.7 | AI Agent | 新增三維度外掛與第三方資源規範 |
| 2026-05-19 | 1.6 | Codex | 新增 Project Manager feature artifact 命名規則，固定 README、spec、TDD spec、dev log 欄位用途 |
| 2026-05-15 | 1.5 | Codex | 對齊 Project Manager 與 SayDo 的資料夾角色、歸檔規則與產品文件位置 |
| 2026-05-15 | 1.4 | Codex | 新增 engineering、design、project-process 目錄慣例 |
| 2026-05-12 | 1.3 | GitHub Copilot | 新增 fix 腳本流程 |
| 2026-05-12 | 1.2 | GitHub Copilot | 改為雙語分層版型 |
| 2026-05-12 | 1.1 | GitHub Copilot | 新增雙語版型規範 |
| 2026-05-12 | 1.0 | GitHub Copilot | 初版 |
