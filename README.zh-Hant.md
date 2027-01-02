# Project Manager: Cross-Discipline Project Orchestration

[**📖 專案公開文件網站 (GitHub Pages)**](https://jason660519.github.io/Project-Manager/) | [English README](./README.md)

Project Manager 是一個跨專案、跨工種、跨專業、跨語言、跨工程領域的 project-management orchestration app。它會從 Folder、GitHub 與各類 domain documents 攝取專案規格與工作輸入，AI-normalize 成 canonical project data，再協助 PM 與各領域專家跨 human roles、AI agents、tools 與 review queues 進行 triage、planning、dispatch 與 reporting。

軟體專案、IDE 與 coding agents 只是其中一個 supported vertical，不是產品邊界；同一套 orchestration model 應可服務 software、product、architecture、construction、structural、civil、MEP、procurement、operations、QA 與 executive stakeholders。

## 產品畫面展示

以下畫面皆為 Project Manager 在本機以瀏覽器模式（browser mode）搭配內建範例專案實際執行時擷取，呈現真實介面而非 mockup。

### 專案進度儀表板（Project Progress Dashboard）

![專案進度儀表板：含 Feature 列、進度條、狀態選單、相依性欄位與派遣按鈕](./docs/guides/images/showcase/dashboard-development.png)

*專案儀表板 → Desktop App Development：在同一張表中檢視整體進度、各 Feature 狀態、相依性欄位與派遣操作；可從工具列顯示或隱藏欄位，配合自己的工作流程。*

### 文件中心（Documentation Hub）

![文件中心：資料夾樹、文件清單、Markdown 預覽與同步摘要](./docs/guides/images/showcase/documentation-hub.png)

*文件中心會讀取專案中的 Markdown、依資料夾分組，並將每筆文件標示為 public、internal 或 restricted，只會把 public 頁面列入發布候選。*

### AI SDKs

![AI SDKs 目錄：列出 Anthropic Claude 模型，底部為各供應商分頁](./docs/guides/images/showcase/ai-sdks.png)

*AI SDKs 集中管理供應商與模型目錄——Anthropic、OpenAI、Gemini、DeepSeek、Grok 等——可設定每個模型的類型、上限與取樣預設值。*

完整展示（含 Progress Templates 與 AI Assistants Control Console）請見 [Product Showcase](https://jason660519.github.io/Project-Manager/showcase)。

## 專案路徑

- **代碼主體**: `<你的本機 Project-Manager 路徑>`
- **App Router**: `app/`
- **核心類型**: `lib/types/`
- **適配器**: `lib/adapters/`
- **配置範例**: `config/samples/project-manager.sample.json`
- **UI 組件**: `components/`
- **開發文檔**: `docs/`
- **工程技術文件**: `docs/engineering/`
- **設計規範**: `DESIGN.md` 與 `docs/design/`

## 核心理念

1. **去中心化**: 進度數據隨專案走（Progress as Code），不強依賴中心化資料庫。
2. **多源攝取 (AI-Powered Ingestion)**: 支援 Word, Excel, Markdown, Project Folder 等多種非標準規格導入，透過 AI 自動映射到標準或動態 Schema。
3. **適配器架構 (Adapter Pattern)**: 自由切換 IDE (Cursor/Trae)、agent CLI (Claude Code/Codex)、domain tools 或未來 service integrations 等 execution surfaces。
4. **上下文感知 (Context-Aware)**: 自動從使用者專案內容或現有規格書中提取並儲存上下文，為接下來的 AI Agent 提供精準的 Prompt。

## 執行模式

Project Manager 支援兩種執行方式，同一份 codebase，功能略有差異：

| 功能 | Browser mode | Tauri app |
|---|---|---|
| Dashboard / UI | ✅ | ✅ |
| AI 呼叫（Anthropic）| ✅ 走 `/api/anthropic` server route | ✅ 走 Rust reqwest |
| API Key 儲存 | `.env` 環境變數（server side）| Release：macOS Keychain；`tauri dev` / launcher：預設 `~/.project-manager/dev-secrets.json`（免 Keychain 彈窗） |
| Spawn Agent CLI | Dry-run（不實際執行）| ✅ 真實執行 |
| 讀寫本地檔案 | ✅ Next.js server 所在機器 | ✅ |
| System Tray / Global Hotkey | ❌ | 計畫中（P2）|

> **Browser mode 適合對象**：在自己機器上跑 `next dev` / `next start`，用瀏覽器當 UI 的開發者、PM power user 或領域專家。不適合部署到遠端 server 給多人使用（spawn 會在 server 機器上執行，不是使用者機器）。

## 快速開始

### 前置需求

- Node.js 22 與 npm（CI 使用 Node 22；本機以 Node 22.22.3 / npm 10.9.8 驗證；`package.json` 目前沒有宣告 `engines`，也尚未提供 `.nvmrc`）
- Rust 1.95 以上（僅 Tauri 桌面模式需要；`src-tauri/Cargo.toml` 宣告 `rust-version = "1.95.0"`）
- 目前沒有發佈任何 GitHub Release 或 `.dmg`，請從原始碼啟動；`npm run tauri:build` 可在本機自行打包桌面安裝檔

### 一鍵啟動（推薦）

`start_project_manager.sh` 是一鍵 wrapper，第一次執行會自動偵測並安裝相依（Node、Rust、npm packages），之後直接啟動：

```bash
git clone https://github.com/jason660519/Project-Manager.git
cd Project-Manager
./start_project_manager.sh           # 自動偵測並啟動 Tauri 桌面 app（首次會自動安裝相依）
./start_project_manager.sh all       # 啟動 PM + Hermes + OpenClaw，並自動開啟輔助頁面
./start_project_manager.sh web       # 只啟動 Next.js web server（不啟動 Tauri）
./start_project_manager.sh aux       # 只開啟 Hermes / OpenClaw / Ollama / Open WebUI / ComfyUI 頁面
./start_project_manager.sh install   # 強制重跑安裝檢查
./start_project_manager.sh update    # 更新 npm packages 與 Rust build
```

> Port 43187 被其他 process 佔用時，可用 `PROJECT_MANAGER_FORCE_KILL_PORT=1 ./start_project_manager.sh start` 強制接管。

`all` 流程會自動開啟：

| Tool | URL |
|---|---|
| Hermes Agent Dashboard | `http://127.0.0.1:9119` |
| OpenClaw Dashboard | `http://127.0.0.1:18790/` |
| Ollama API | `http://192.168.1.6:11434/` |
| Open WebUI | `http://192.168.1.6:38457/` |
| ComfyUI | `http://192.168.1.6:30000/` |

可用 `PROJECT_MANAGER_NO_OPEN=1` 測試啟動流程但不開 browser；也可用 `PROJECT_MANAGER_OLLAMA_URL`、`PROJECT_MANAGER_OPENWEBUI_URL`、`PROJECT_MANAGER_COMFYUI_URL` 覆蓋輔助頁面位址。
在 macOS 上，launcher 會先檢查 Google Chrome、Microsoft Edge、Brave Browser、Safari 既有分頁；頁面已經開著時不會重複開新分頁。可用 `PROJECT_MANAGER_BROWSER_DEDUP=0` 關閉分頁去重。

開發啟動會自動設定 `PM_DEV_PLAINTEXT_SECRETS=1`，讓 Tauri debug build 使用 `~/.project-manager/dev-secrets.json`，避免 macOS Keychain 在 unsigned rebuild 後重複要求系統密碼。若要刻意測試 Keychain，可用 `PM_DEV_PLAINTEXT_SECRETS=0 ./start_project_manager.sh start` 或 `npm run tauri:dev:keychain`。

### Browser Mode（推薦給開發 / E2E 測試）

```bash
git clone https://github.com/jason660519/Project-Manager.git
cd Project-Manager
npm install
cp .env.example .env          # 填入 ANTHROPIC_API_KEY
npm run dev
```

開啟 `http://localhost:43187`

### Tauri App（完整桌面功能）

```bash
npm install
npm run tauri:dev             # 開發模式（需安裝 Rust toolchain；預設使用 dev secrets file）
# 或
npm run tauri:build           # 打包成 .app / .exe；會拒絕 PM_DEV_PLAINTEXT_SECRETS=1
```

## 目前 MVP 範圍

- 從各專案根目錄的 `.project-manager/config.json` 載入專案、Feature 與 Adapter 設定（格式範例：`config/samples/project-manager.sample.json`）。
- 在首頁 Dashboard 顯示 Feature 進度、狀態與派遣操作。
- 透過 `/api/bridge/execute` 產生 adapter dry-run 執行計畫，涵蓋 IDE、agent 與未來 domain-tool targets。
- Browser mode：AI 呼叫透過 `/api/anthropic` server route 代理，key 不暴露至 browser。
- Tauri mode：AI 呼叫在 Rust 層執行，key 由 Rust 管理（release 用 Keychain；debug 預設本機 dev 檔），renderer 永遠看不到原始 key。詳見 `.project-manager/dev-logs/dev-keychain-bypass-2026-05-20.md`。

## 驗證指令

- `npm run guard:legacy-surfaces`
- `npm run branch:check`
- `npm run verify:baseline`
- `npm run verify:quick`
- `npm run typecheck`
- `npm run build`
- `npm run docs:check`
- `npm run docs:site:check`
- `npm run standards:colors`
- `npm run githooks:install`
- `npm audit --omit=dev`

驗證採 **local-first**：`npm install` / `npm ci` 會自動啟用 repo git hooks（`.githooks/`），`git push` 預設在本機執行完整 `npm run verify:baseline`。GitHub Actions（`.github/workflows/verify-baseline.yml`）改為僅手動觸發（`workflow_dispatch`）。`PM_PRE_PUSH_QUICK=1` / `PM_SKIP_PRE_PUSH_VERIFY=1` 旗標與 `--no-verify`／未安裝 hooks 的 clone 繞過風險，見 [Verification Runbook §7](./docs/engineering/verification-runbook.md#7-ci-and-local-git-hooks)。

## 技術文件入口

- [Architecture Overview](./docs/architecture/architecture-overview.md): 系統資料流、雙模式執行與文件格式策略。
- [File Naming Standards](./docs/file-naming-standards.md): Project Manager/SayDo 對齊後的檔案命名與歸檔規則。
- [User Guides](./docs/guides/getting-started.md): 對外使用說明與功能導覽（public，發布至 `/documentation`）。
- [Product Docs](./docs/product/README.md): 產品策略文件入口（PRD、競品分析）— **internal only**，不對外發布。
- [Engineering Docs](./docs/engineering/README.md): runtime bridge、storage/schema、ingestion、security、verification runbooks。
- [Document Classification Standard](./docs/engineering/document-classification-standard.md): public/internal/restricted 文件分類與對外發布 gate。
- [Documentation Site Sync](./docs/engineering/documentation-site-sync.md): `/documentation` 靜態網站如何從 `docs/` 產生 folder/document pages。
- [Technical Documentation Audit](./docs/engineering/technical-documentation-audit.md): 目前文件缺口、已補文件與下一批建議。
- [Legacy Surface Guard](./docs/engineering/legacy-surface-guard.md): 防止舊版 Coding Editor、舊 `/xmux` 入口與非拖拽 dashboard sheets 回歸。
- [ADR Index](./docs/architecture/README.md): 已接受的架構決策。

---

## 多語言貢獻指南

Project Manager 的介面已完整國際化，翻譯檔位於 [`lib/i18n/`](./lib/i18n/)，由 TypeScript 強制結構完整性（缺少任何 key 即型別錯誤）。

### 修正錯誤翻譯

1. 開一個標有 **`i18n:<語言代碼>`**（例如 `i18n:zh-hant`）的 GitHub issue，說明哪個詞翻譯有誤。
2. Fork → 編輯 `lib/i18n/<語言代碼>.ts`。
3. 先查閱 [`lib/i18n/GLOSSARY.md`](./lib/i18n/GLOSSARY.md) 的術語表 — 若術語表本身也有誤，請在同一個 PR 中一起修正。
4. 執行 `npm run typecheck`，必須通過。
5. 開 PR，只異動 `lib/i18n/<語言代碼>.ts`（以及如有需要的 `GLOSSARY.md`）。

### 新增語言

1. 建立 `lib/i18n/<bcp47>.ts`，實作 `Translations` 介面的所有 key（TypeScript 會在缺少 key 時報錯）。
2. 在 `lib/hooks/useLang.ts` 的 `LANGS` 陣列新增 `{ id, label, name, flag }` 並擴充 `LangId` union。
3. 在 `lib/i18n/index.ts` 中登錄 export。
4. 在 `lib/i18n/GLOSSARY.md` 為新語言新增一欄。
5. 執行 `npm run typecheck`，必須通過。
6. 開 PR — 合併前需要母語者 review。

### 術語表

[`lib/i18n/GLOSSARY.md`](./lib/i18n/GLOSSARY.md) 是所有關鍵技術詞彙的權威對照表。翻譯檔中用 `// GLOSSARY: <key>` 行內標注來指向對應的術語表條目。

---

## 授權條款

本專案採用 **Business Source License 1.1 (BSL 1.1)** 授權條款：
- **非商業 / 個人使用**：完全免費且無限制。
- **商業使用**：僅允許個人或 3 位（含）以下使用者的團隊使用。超過 3 位使用者的商業團隊或將本軟體作為託管服務（SaaS）銷售，需購買商業授權。
- **未來開源承諾**：於 **2029-05-26**，本版本的程式碼授權條款將自動轉化為 **Apache License, Version 2.0** 開源授權。

詳細資訊請參閱 [LICENSE](./LICENSE) 檔案。
