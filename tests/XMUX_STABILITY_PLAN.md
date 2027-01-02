# xmux stability plan

- Status: proposed plan; no xmux feature code or tests changed in this pass
- Last updated: 2027-01-02
- Scope: xmux, Project Manager's in-app tiling workspace at `/xmux` (terminals, browser panes, folder tabs, binary layout tree, workspaces, notifications, AI Assistant dock), inspired by [cmux](https://github.com/manaflow-ai/cmux) / [cmux.com](https://cmux.com/).
- Related: `tests/TEST_REGISTRY.md`, `tests/TEST_PLAN.md`, `docs/guides/features/xmux.md`, `docs/architecture/ADR-013-xmux-libghostty-terminal.md`, `.project-manager/features/F27`, `F28`, `F31`, `F34`, `F35`, `F36`, `F41`.

## 1. Honest current position

**xmux does not currently surpass cmux, and this plan does not claim that it does or already does.** No head-to-head benchmark between xmux and cmux has been run, and most xmux stability evidence today comes from jsdom/Vitest tests that mock PTY and native browser behavior rather than from a real Tauri runtime.

What is evidenced as of 2027-01-02:
- The existing Vitest suite (`npm test`) passed: 255 files, 1,603 tests, 1 skipped, exit 0. That includes 12 `__tests__/xmux.*` files covering layout persistence, terminal registry behavior, browser URL chrome, selected-element snippets, workspace paths, terminal API boundaries, and perf-script schemas/static guardrails.
- `node scripts/xmux-perf-static.mjs --json` reports static P0 guardrail flags as present: `webglAddonLoaded=true`, `ptyOutputBatched=true`, `ptyExitHandled=true`, `nativePtyBenchmarkHook=true`, `tauriPerfRunner=true`, `matrixPerfRunner=true`, `persistDebounceMs=200`, `entriesPollToInstallerRatio=0.03506253844576584`. This is a source-level report, not a runtime latency/memory measurement.
- The Tauri E2E CI job runs 1 smoke script (`smoke.project-dashboard.sh`: `tauri-pilot ping`, `windows`, `snapshot -i`); it does not open `/xmux` or exercise a terminal, split, workspace switch, or session restore.
- Live xmux perf runs (`npm run xmux:perf`, `xmux:perf:tauri`, `xmux:perf:matrix`), `cargo test`, and `verify:baseline` were not run in this taxonomy pass.

Current xmux surface (discovery counts):
- `app/ui/views/XmuxView.tsx` (938 lines), `app/xmux/page.tsx`, `app/api/xmux/{open-terminal,terminal}/route.ts`.
- `components/terminal/`: `Block.tsx` (251), `LayoutRenderer.tsx` (201), `PaneShell.tsx` (160), `TerminalRegistry.ts` (394), `TerminalSlot.tsx` (52), `blockLayout.ts` (222), `destroyBlockItems.ts` (17).
- `lib/xmux/`: `layoutPersistence.ts` (169), `nativePtyBenchmark.ts` (127), `selectedElementSnippet.ts` (141), `workspacePaths.ts` (100).
- `src-tauri/src/xmux_webview.rs` (native webview/browser bridge).
- `scripts/xmux-perf-{runtime,tauri,matrix,static}.mjs`; 6 xmux perf/guardrail tests.
- 12 xmux test files: `xmux.browser-url-chrome.test.tsx`, `xmux.layoutPersistence.test.ts`, `xmux.nativePtyBenchmark.test.ts`, `xmux.perf-matrix-script.test.ts`, `xmux.perf-runtime-script.test.ts`, `xmux.perf-static-script.test.ts`, `xmux.perf-tauri-script.test.ts`, `xmux.registry.test.tsx`, `xmux.selectedElementSnippet.test.ts`, `xmux.terminal-boundaries.test.ts`, `xmux.terminalRegistry.performance.test.ts`, `xmux.workspacePaths.test.ts`.

## 2. Current gap versus cmux

This table compares what Project Manager documents/implements today with the cmux concepts referenced by `docs/guides/features/xmux.md` and `ADR-013`. It is a gap register, not a benchmark result.

| Area | xmux today (evidenced) | cmux reference concept / expectation | Gap to close |
|---|---|---|---|
| Terminal renderer | `@xterm/xterm` + `@xterm/addon-webgl` inside the Tauri WebView (ADR-013 Phase 1). | GhosttyKit/libghostty native terminal surface (`GhosttyTerminalView` in Swift/AppKit) per ADR-013. | Rendering path and latency/memory are not equivalent to native libghostty; ADR-013 Phase 2 (native NSView aligned to panes, macOS) is planned, not implemented. No measurement proves xmux is faster or more stable. |
| Session restore | `lib/xmux/layoutPersistence.ts` persists workspace layouts in `localStorage` (`pm.xmux.layout.snapshots`), covered by `xmux.layoutPersistence.test.ts`; `docs/guides/features/xmux.md` still says layout lives in memory only. | cmux session restore (workspace/session state restore). | Reconcile doc/code drift; define what is restored (layout, tabs, PTY sessions, cwd, scrollback?); PTY processes do not survive app restart today; restore path has no Tauri E2E coverage. |
| Notifications | Bell + placeholder notification panel; unread dot/badge from workspace data; `XMuxView` has placeholder card text; no real PTY OSC notification pipeline. | cmux notifications across workspaces/agents (OSC 9/99/777, GitHub/agent events). | Implement OSC 9/99/777 parsing and real notification routing, unread state persistence, click-to-focus, and loss/latency tests. |
| Keyboard-first navigation | Mouse/click-driven splits, tab switching, focus; Cmd+I is visual title only; Cmd+Shift+U marked planned; no shortcut test suite. | cmux keyboard/CLI ergonomics for panes, splits, tabs, workspaces, notifications. | Implement keybindings and pane focus/split/close/tab-cycle shortcuts with tests; current UX is less keyboard-capable than cmux. |
| CLI / socket / automation | `xmux` adapter delegates to a user-installed `cmux` binary (F27); no full cmux socket/API integration or browser automation contract. | cmux API/socket, browser automation, SSH, Claude Code Teams integration. | Decide whether to integrate installed cmux CLI/socket or keep xmux self-contained; no E2E automation bridge tests today. |
| Browser panes | In-app iframe/browser tab with URL chrome, native browser bounds, reload/zoom/console capture, select-element; folder tab. Native Console UI hidden since 2026-05-31 pending reliability pass (F34). | cmux native browser surfaces + automation. | Reliability pass for console/selection/native bounds; cross-webview error tests; no real-browser E2E coverage. |
| Multi-agent ergonomics | AI Assistant dock under xmux (F34); agent workflow DAG control plane (F35) exists but is separate from xmux terminal/workspace stability. | cmux multi-agent workspace/teammate splits integration. | Wire DAG/dispatch workers into xmux workspaces with integration/E2E tests; not done. |
| Automated stability evidence | 12 jsdom/Vitest files + static/sample perf guardrails; macOS smoke script unrelated to xmux; no soak, chaos, load, leak, or latency thresholds in CI. | Mature app with session restore, notifications, real PTY/browser usage; public claims require runtime evidence. | Build the coverage and measurement program below before making any parity/surpass claim. |

**Bottom line:** xmux has a reasonable unit/component foundation and explicit P0 guardrails, but it is not demonstrated to match or exceed cmux on native terminal performance, session restore, notifications, keyboard ergonomics, automation, or long-running stability. "Surpass cmux" is a goal to earn with measurements, not a current fact.

## 3. Concrete test coverage plan for xmux window / terminal / workspace management

### 3.1 Unit tests (near code; indexed under `01_UNIT_TESTS`, plus `19`/`20`)

Layout / window / block tree (`components/terminal/blockLayout.ts`, `destroyBlockItems.ts`, `Block.tsx`, `LayoutRenderer.tsx`):
- Split right/down at root leaf, nested split, and existing sibling fallback (sibling exists → add tab instead of no-op).
- Split ratio clamp 10%–90%; divider drag updates only the immediate split's children; stored ratio survives re-render.
- Closing a tab: non-last tab keeps block; last tab removes block and sibling takes parent's full space (both vertical and horizontal); nested collapse; closing all blocks re-seeds initial terminal + browser block.
- Tab operations in mixed block (terminal + browser + folder): active tab selection, close ordering, add terminal/browser/folder targets, title/icon updates.
- Deterministic block/split ids, stable React keys, destroy hook clears registry entries exactly once.
- Property-based invariants (Phase X2): for any sequence of split/close/add-tab operations, every leaf is reachable, every split has two children, ratios stay in [0.1, 0.9], no orphan blocks, close-all always results in a seeded valid layout.
- Window-level resize: sidebar resize clamp, pane fit deferred until host has non-zero dimensions, resize observer debounce.

Terminal lifecycle (`components/terminal/TerminalRegistry.ts`, `TerminalSlot.tsx`, `lib/xmux/nativePtyBenchmark.ts`):
- Spawn success/failure: PTY unavailable, shell missing, cwd missing → actionable UI message, no silent failure.
- Session key uniqueness per tab and workspace; switching workspace/tab does not reuse another session; closing one tab does not kill another workspace's terminal.
- Visibility contract: hiding a block (workspace switch/collapse) must not kill the PTY or dispose xterm (current comment intent); re-showing refits.
- Resize path: ResizeObserver → debounced fit → `pty.resize(cols, rows)`; no resize calls when host < 20px; timer cleanup on dispose.
- Output batching ordering/size limits and input write path; no dropped or reordered chunks under synthetic bursts.
- xterm exit handling: exit code 0 vs non-zero vs signal message; listeners disposed; tab state marked exited; restart/new tab behavior.
- Renderer path: WebGL addon loads when available; failure falls back without crashing; addon disposal; benchmark hook gated to Tauri.
- Dispose/kill idempotency: destroy block/tab kills PTY once, disposes xterm/observers/listeners; 1,000-cycle open/close loop leaks zero sessions/listeners (also in soak).
- Native browser console poll/clear payload size and error handling (`xmux.browser-url-chrome.test.tsx` already covers parts).

Persistence / workspace management (`lib/xmux/layoutPersistence.ts`, `lib/xmux/workspacePaths.ts`, `XmuxView.tsx`):
- Save/load round-trip per workspace, version field validation, incompatible version fallback, corrupt JSON fallback, localStorage parent key fallback, quota/write-failure handling without losing in-memory layout.
- Debounced writes (200ms) during resize/split storms: no write per frame, flush on unmount/navigation, only changed workspace written.
- Workspace add/remove/close/reopen/switch isolation; deleting a workspace removes or ignores stale layout; first visit seeds default; empty workspace re-seed; unread notification badge state.
- Path derivation for project root: valid root, missing root, empty string, invalid/cross-platform path, symlink, root override; folder tab root and cwd consistency.
- Browser default homepage selection (project GitHub URL vs in-app dashboard) and workspace header derived data.

API / boundaries (already partly covered):
- `app/api/xmux/terminal/route.ts`: default-deny allowlist/blocklist, sudo/unknown/injection/cwd escape, malformed body, non-string fields, timeouts/output caps; parity with F41 policy used by chat tool executor.
- `app/api/xmux/open-terminal/route.ts`: validation/error boundaries.

### 3.2 Integration tests (indexed under `03_INTEGRATION_TESTS`, `05_CONTRACT_TESTS`)

- XmuxView + TerminalRegistry + mocked `tauri-pty`: open terminal, split right/down, type/echo, close tab collapses block, close all re-seeds, switch workspace keeps sessions and layout separate, reload state from persisted snapshot.
- Tauri bridge/native browser contract: `lib/bridge/index.ts` wrappers ↔ capabilities ↔ Rust commands parity; native bounds sync; suspend/resume painting on resize; safe unlisten and `cancelled` guards for xmux listeners; browser navigation/reload/zoom/console/select-element flows with mocked bridge.
- Layout persistence integration: mount XmuxView, mutate layout, unmount/remount, assert restored state; corrupt stored snapshot and older schema fallback; storage quota error path.
- Rust side (Phase X1): `cargo test --manifest-path src-tauri/Cargo.toml` for xmux webview helpers and PTY/native browser command logic; where CI supports a Tauri runtime, a PTY integration test spawning a real shell, asserting sentinel output, resize, and clean kill.
- Cross-module: xmux worker/adapter integration with dispatch/workflow DAG (F35) and terminal command policy (F41) — shared allowlist enforced from Chat, xmux terminal API, and Tauri spawn.

### 3.3 E2E tests (tauri-pilot, macOS CI; indexed under `04_FUNCTIONAL_TESTS`, `21_SMOKE_TESTS`, `07_REGRESSION_TESTS`)

Current: 1 smoke script (`smoke.project-dashboard.sh`); none touch xmux. Add under `e2e/tauri-pilot/`:

1. `smoke.xmux.sh` — launch app, open `/xmux`, assert sidebar workspace row, active workspace header, tab strip/terminal/browser controls via snapshot; close app cleanly. Run on PR/main.
2. `functional.xmux-terminal.sh` — add terminal tab; run `printf xmux-ok\n`; assert output via snapshot; trigger non-zero exit and assert exit message; close tab and assert cleanup; verify no uncaught errors/dev-overlay issues.
3. `functional.xmux-layout.sh` — split right and down; assert sibling blocks; drag divider and assert ratio change; close last tab in block and assert sibling expands; close all and assert re-seed; resize window and verify content refits.
4. `functional.xmux-workspace.sh` — switch between two workspaces; assert independent layouts/tabs; toggle bell/notification panel; restart app and assert persisted layout restore (after confirming persistence contract and fixing doc drift); close/reopen workspace sheet.
5. `functional.xmux-browser.sh` — default browser tab homepage; URL bar navigation; reload/zoom; folder tab lists project root; select-element mode into AI Assistant (where native mode available).
6. `regression.xmux.sh` — rapid split/close sequence (20+ blocks), 10 terminal tabs, rapid resize, kill PTY process, corrupt `pm.xmux.layout.snapshots`, reopen; assert clean recovery, zero uncaught errors, no orphan panes.
7. `functional.xmux-keyboard.sh` (after keyboard work) — split/focus/tab-cycle/workspace-switch shortcuts; shortcut help/visual parity.
8. `functional.xmux-notifications.sh` (after OSC work) — emit OSC 9/99/777 sentinel from PTY; assert bell unread badge/panel and click-to-focus; no loss over repeated signals.

Run policy: smoke + terminal + layout on PR (macOS, Phase X1); workspace/browser/regression on main and release, then promote to PR once stable (flakiness < 2%); keyboard/notifications when implemented. Reports go to ignored `.project-manager/e2e-reports/tauri-pilot`; upload artifacts in CI.

## 4. Stability metrics and measurable targets

All targets below are **proposed**, not achieved; no baseline has been measured yet. They require Jason's approval and a recorded baseline on agreed reference hardware before becoming gates. Use synthetic, reproducible workloads and 3+ runs per metric (report median and p95; publish raw JSON artifacts).

| Metric | Definition / measurement | Proposed target (to approve) | Current evidence |
|---|---|---|---|
| PTY input→echo round-trip latency | Send timestamped marker through real PTY, measure until echoed, 1,000 samples via `xmux:perf:tauri`/PTY harness. | p50 ≤ 10 ms, p95 ≤ 30 ms on reference Mac; zero lost/reordered markers. | Not measured (sample JSON schema only). |
| Typing → render latency | Keystroke to glyph visible in terminal; marker/RAF harness in Tauri runtime. | p95 ≤ 16 ms (60 fps budget); no unbounded output batching delay (≤ 50 ms). | Not measured. |
| Split/resize smoothness | RAF frame deltas during 5 s continuous divider drag + window resize. | Average ≥ 55 fps; ≤ 1% frames > 50 ms; no blank pane after drag. | Static guardrails only (WebGL, batching, 200 ms debounce). |
| Terminal tab open latency | Click new terminal → prompt visible. | p95 ≤ 300 ms (calibrate after baseline). | Not measured. |
| Workspace switch latency | Click workspace → layout visible/usable. | p95 ≤ 100 ms; sessions preserved. | Not measured. |
| Session/PTY leak | Open/close 1,000 terminal tabs across 50 workspaces; count PTYs, xterm instances, ResizeObservers, listeners, timers. | 0 leaked PTYs/sessions/listeners; heap/RSS growth ≤ 5% over initial stable baseline. | Unit-level dispose/performance tests only; no leak measurement. |
| Long-run soak | 8 panes (mix terminal/browser/folder), 2-hour continuous output + workspace switches/perf script. | RSS growth ≤ 5%; handle count stable; 0 uncaught errors; no frozen UI. | Not implemented. |
| Layout restore success | Restart app over 50 valid snapshots + corrupt/old-version variants. | 100% valid restore; 100% safe fallback with no crash/data-loss. | Unit round-trip/corrupt fallback tests pass; no Tauri E2E restore. |
| Terminal spawn success | Real PTY spawns across supported macOS (and Linux if supported). | ≥ 99.5% excluding broken user shell config; failures show actionable message. | No real-runtime measurement; mock tests only. |
| Notification delivery (after implementation) | Emit 100 OSC 9/99/777 sentinels; verify panel/badge. | 0 lost; p95 delivery ≤ 200 ms; unread state survives restart. | Not implemented. |
| Crash-free sessions | Release/CI E2E + local logs (if telemetry approved). | ≥ 99.9% sessions without uncaught renderer/Tauri crash. | No telemetry or session metric. |
| Event/listener leaks | Mount/unmount xmux view 100 times; count Tauri listeners. | 0 dangling listeners; no unlisten errors. | Some listener unit tests; no cycle test. |
| Dev-overlay issues | `npm run verify:dev-issues -- --routes /xmux`. | 0 issues on /xmux after changes. | Not run in this pass. |
| cmux comparison | Same reference Mac, same shell workload/content, same harness, 3+ runs for each app. | xmux must meet all must-have targets and beat cmux on agreed metrics (e.g., ≥ 10% or statistically significant) before any "surpass" claim. | No comparison exists. |

**Claim rule:** do not write or say "xmux surpasses cmux" in docs, PRs, or release notes until the comparison protocol above has been run and published with raw artifacts; until then, state the measured numbers and remaining gaps.

## 5. Phases

| Phase | Window | Work | Exit criteria |
|---|---|---|---|
| **X0 — Taxonomy (this pass)** | Done 2027-01-02 | 42-category taxonomy, registry, plans; xmux tests referenced unchanged; gap register. | Taxonomy validator passes; xmux gaps documented honestly; no feature changes. |
| **X1 — Baseline & runtime smoke (0–2 weeks)** | Short | Unit depth for layout tree, TerminalRegistry lifecycle, persistence debounce/migration, shell paths; add `smoke.xmux.sh`, `functional.xmux-terminal.sh`, `functional.xmux-layout.sh`; add xmux smoke E2E job on macOS CI; run first real Tauri perf baseline; fix xmux.md memory-only doc drift; wire `cargo test` for Rust xmux helpers. | New unit tests pass in `npm test`; xmux smoke E2E runs in CI on PR; baseline report (latency, FPS, RSS) stored as artifact with date/commit; doc drift fixed. |
| **X2 — Depth, persistence, stability gates (2–6 weeks)** | Medium | Workspace/persistence E2E restore + multi-workspace tests; browser/folder/select-element regression; leak/soak and load harness; property/fuzz tests for layout/persistence; keyboard navigation (if prioritized) with tests; OSC 9/99/777 notifications with tests; perf thresholds enforced in CI; chaos injections (kill PTY, corrupt storage, reload). | xmux core unit coverage ≥ 80% lines/branches; all must-have metrics measured and gated; nightly soak/chaos green; flaky rate < 2%; workspace restore E2E green. |
| **X3 — Parity & cmux comparison (6–10 weeks)** | Longer | Close prioritized feature gaps (session restore semantics, notifications, keyboard, browser reliability, optional cmux CLI/socket bridge); evaluate ADR-013 Phase 2 GhosttyKit per Jason; build comparison harness and run xmux vs cmux on identical hardware/workload. | Published comparison report with 3+ runs and raw data; "surpass" statement only if claim rule satisfied; otherwise documented gap and next steps. |
| **X4 — Continuous operation** | Ongoing | Nightly soak/chaos/perf trend, release gate with full xmux E2E/perf evidence, optional telemetry/SLO/exception tracking/on-call (with Jason privacy approval). | Release requires xmux evidence; regressions detected nightly; monitoring/SLO/runbook only after approval. |

## 6. Risks, dependencies and decisions needed

Risks / dependencies:
- Native renderer (libghostty/GhosttyKit) is a major Tauri/Rust/Swift FFI effort with signing and layout-sync work (ADR-013 Phase 2); WebView xterm cannot be assumed to match native performance without measurement.
- Tauri E2E automation depends on `tauri-pilot` CLI 0.7.1 capabilities and macOS runners; PTY/native browser require a real Tauri runtime, not jsdom.
- macOS CI minutes/cost for E2E and perf matrices; self-hosted runner may be needed.
- PTY process behavior varies with user shell config, cwd permissions, and OS; tests must isolate temp homes/cwds and synthetic shells.
- localStorage snapshots are bounded by WebView quota; large layouts/snapshots need size limits and fallback.
- cmux comparison needs installing/running cmux on the same reference hardware and an agreed workload; its behavior may change across versions, so pin version/commit.
- Telemetry/privacy (categories 30, 31, 40) is unapproved; default to local-only evidence.

Needs Jason:
1. Operational definition of "surpass cmux": weighted must-have metrics and feature parity list; minimum margin.
2. Reference hardware and shell workload for measurements; approval to install/run cmux for comparison.
3. Priority order among session restore, real notifications, keyboard-first navigation, browser reliability, CLI/socket integration, and ADR-013 Phase 2 libghostty.
4. CI budget/runner choice for macOS xmux E2E and perf/soak.
5. Privacy decision on telemetry/release monitoring/exception tracking.

## 中文摘要

- 目前 xmux **尚未**超越 cmux，本計畫也不作此宣稱：專案沒有執行過 xmux 與 cmux 的對照量測，現有 xmux 證據主要來自 jsdom/Vitest 的 12 個測試檔案與靜態效能防護報告；Tauri 冒煙 CI 只有 1 個與 xmux 無關的腳本，且本次未執行即時效能、`cargo test` 或 `verify:baseline`。
- 誠實差距：終端渲染仍為 WebView 內的 xterm + WebGL（cmux 採 GhosttyKit/libghostty 原生渲染，ADR-013 Phase 2 仍為計畫）；版面持久化已有 `localStorage` 實作但文件仍寫「僅記憶體」且缺少重啟還原的 E2E；通知面板仍為佔位；鍵盤操作極少；無 cmux socket/CLI 完整整合；無長時間浸泡、洩漏、延遲門檻或對照基準。
- 測試計畫：單元測試涵蓋版面樹分割/關閉/比例不變量、TerminalRegistry 生命週期與洩漏、持久化版本/毀損回退、工作區路徑與 API 邊界；整合測試涵蓋 XmuxView + Registry + 模擬 PTY、橋接/能力合約、Rust 端測試；E2E 新增 `smoke.xmux`、終端、版面、工作區還原、瀏覽器、回歸與（實作後）鍵盤/通知腳本。
- 指標與階段：提出可量測目標（PTY 回顯延遲 p95 ≤ 30ms、輸入渲染 p95 ≤ 16ms、縮放 ≥ 55fps、1,000 次開關零洩漏、2 小時浸泡 RSS 成長 ≤ 5%、版面還原 100%、無未捕捉錯誤），皆為待核准的提議值，須先量測基線。X1 建基線與 Tauri 冒煙；X2 深度、還原、浸泡與門檻；X3 才在相同硬體與工作量下與 cmux 對照，達標且優於 cmux 才可宣稱超越；X4 常態化夜間測試與發布門檻。
