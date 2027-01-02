# Project Manager test and CI/CD plan

- Status: proposed plan (this pass creates the taxonomy, registry and plan only)
- Last updated: 2027-01-02
- Scope: the whole Project Manager app (Next.js 16 static export + React 19 + Tauri v2 / Rust + Supabase RLS + eval harness) **including xmux** (in-app tiling workspace under `/xmux`, inspired by [cmux](https://github.com/manaflow-ai/cmux)).
- Related documents: `tests/TEST_REGISTRY.md`, `tests/XMUX_STABILITY_PLAN.md`, `AGENTS.md`, `docs/engineering/verification-runbook.md`, `docs/engineering/runtime-bridge.md`, `.project-manager/features/F27`–`F36`/`F41`, `docs/architecture/ADR-013-xmux-libghostty-terminal.md`.

## 1. Current state (measured on 2027-01-02)

### 1.1 What exists

| Layer | Location and count | Runner | Wired into gate? |
|---|---|---|---|
| Unit + component + route tests (Vitest, jsdom) | `__tests__/` 226 files (12 `xmux.*`, 1 in `runs/`); `lib/i18n/__tests__/` 2; `.project-manager/features/*/tests/` 27 (24 folders) = **255 files** | `npm test` (`vitest run`) | Yes — `verify:baseline` step 9 |
| Rust unit tests | `src-tauri/src/` 49 `#[test]`/`#[tokio::test]` attribute occurrences | `cargo test --manifest-path src-tauri/Cargo.toml` | **No** — baseline runs `cargo check` only |
| Supabase RLS SQL tests | `infra/supabase/tests/`: 10 `*.test.sql` + 2 helpers + 1 fixture = 13 files | `PM_SUPABASE_RLS_INTEGRATION=1 npm run test:supabase-rls [-- --docker]` | **No** — opt-in; default prints instructions and exits 0 |
| Tauri E2E smoke | `e2e/tauri-pilot/` 1 script (`smoke.project-dashboard.sh`: `ping`, `windows`, `snapshot -i`) | `npm run e2e:pilot:smoke`, `npm run e2e:pilot` | Separate macOS CI job only |
| Eval / benchmark harness | `eval/` 44 files (runners, adapters, scoring, datasets, policies, prompts, sample reports) | `npm run eval:*` | **No** |
| xmux perf harness | `scripts/xmux-perf-{runtime,tauri,matrix,static}.mjs` + `lib/xmux/nativePtyBenchmark.ts`; 6 guardrail tests in `__tests__/xmux.*` | `npm run xmux:perf*`, `node scripts/xmux-perf-static.mjs --json` | **No** — only static/sample guardrail tests run inside `npm test` |
| Static / config checks | 8 custom scripts + typecheck + docs governance + build | `npm run verify:baseline` | Yes (steps 1–8, 10–11) |
| Vendored sidecar | `hermes-agent/` 1,512 test-like files with its own Python/Node configs | own suites | **No** — out of PM verify gate |

Last recorded run in the taxonomy pass: `npm test` → exit 0, `255` test files passed, `1603` passed, `1` skipped, `20.11s`. Nothing else was run in that pass (see `tests/TEST_REGISTRY.md`).

### 1.2 Current verification baseline (`npm run verify:baseline` → `scripts/verify-baseline.sh`)

The script runs these steps in order, stopping on first failure:

1. `npm run typecheck` (`next typegen && tsc --noEmit`)
2. `npm run agents:check` (`node scripts/check-agents-drift.mjs`)
3. `npm run docs:check` (`./scripts/docs-governance-check.sh`)
4. `npm run docs:site:check` (`node scripts/sync-documentation-site.mjs --check`)
5. `node scripts/audit-table-sheets.mjs --check --fail-on-warnings`
6. `node scripts/check-static-export-hygiene.mjs`
7. `node scripts/check-native-dialogs.mjs`
8. `node scripts/check-ui-i18n.mjs`
9. `npm test` (Vitest, 255 files)
10. `cargo check --manifest-path src-tauri/Cargo.toml` (skipped with a message when `cargo` is not in `PATH`)
11. `npm run build` (`prebuild`: `guard:legacy-surfaces` + `docs:site:sync`; then `next build`)

After the script, manual browser/Tauri smoke is still required for UI changes per `docs/engineering/verification-runbook.md` §6.3.

### 1.3 Current GitHub Actions (`.github/workflows/` has 2 files)

`verify-baseline.yml`:
- Triggers: `pull_request` to `main`, `push` to `main`, `workflow_dispatch`.
- Concurrency: group `verify-baseline-${{ github.ref }}`, `cancel-in-progress: true`.
- Job `verify` (`ubuntu-latest`, timeout 30 min): checkout → Node 22 with npm cache → `npm ci` → Rust stable → `Swatinem/rust-cache` (`workspaces: src-tauri`) → install Tauri Linux deps (libwebkit2gtk-4.1-dev, libappindicator3-dev, librsvg2-dev, patchelf, libssl-dev) → `npm run verify:baseline`.
- Job `e2e-tauri-pilot-smoke` (`macos-latest`, timeout 30 min): checkout → Node 22 + `npm ci` → Rust stable + cache → `cargo install tauri-pilot-cli --version 0.7.1` → `npm run e2e:pilot:smoke` → upload artifact `.project-manager/e2e-reports/tauri-pilot` (retention 7 days).

`deploy-docs.yml`: VitePress docs site build/deploy to GitHub Pages on `push` to `main` touching `docs/guides/**`, `docs-site/**`, or the workflow, plus `workflow_dispatch`.

### 1.4 Current local hooks (`.githooks/`)

- `pre-commit`: only when staged `*.ts`/`*.tsx` exist → `npm run verify:static-export` → `npm run table:sheet:audit -- --check` → optional company gate `/Users/Company-AI-App-Standards/scripts/check-table-governance.mjs` when that absolute path exists.
- `pre-push`: default `npm run verify:quick`; `PM_PRE_PUSH_BASELINE=1` upgrades to `npm run verify:baseline`; `PM_SKIP_PRE_PUSH_VERIFY=1` skips (must be justified in the PR). Comments note CI runs full baseline on PR/main.
- Installed with `npm run githooks:install`.

### 1.5 Current gaps (honest)

1. The 42-category taxonomy check is not in `verify:baseline`, pre-push, or CI yet.
2. Rust tests (49 test attributes) never run in baseline/CI (`cargo check` only).
3. No coverage tooling/thresholds; no lint script despite ESLint devDependencies.
4. Supabase RLS SQL is opt-in only; not run in CI.
5. E2E has 1 smoke script on macOS only and does not touch `/xmux`; no functional UI flows.
6. xmux perf harness has no thresholds, no live CI run, no memory/leak/soak metrics, and no cmux comparison.
7. No visual regression or real WebView/Tauri UI assertions.
8. Eval benchmark harness is not gated and has no committed baseline thresholds.
9. No threat model or penetration test; no release monitoring/exception tracking/SLO (privacy and scope decisions needed).
10. Doc/code drift: `docs/guides/features/xmux.md` states layout lives in memory only, while `lib/xmux/layoutPersistence.ts` and `__tests__/xmux.layoutPersistence.test.ts` implement localStorage persistence.
11. `hermes-agent/` boundary is undefined (1,512 vendored test-like files, not in the app gate).

## 2. Unit test plan (whole app)

Policy: **keep unit tests near the code (GOV-003)** — `lib/**/__tests__/`, `components/**/__tests__/` or module-adjacent `*.test.ts(x)`, `__tests__/` for cross-module/component tests, `.project-manager/features/<ID>/tests/` for feature-scoped tests. The taxonomy folder `tests/01_UNIT_TESTS/` is the index and evidence card; do not move existing tests into it. Add the module-adjacent Vitest include pattern if new co-located tests are introduced.

### 2.1 Priority modules and concrete cases

| Area | Existing coverage | Unit gaps to add | Category |
|---|---|---|---|
| xmux layout tree (`components/terminal/blockLayout.ts`, `destroyBlockItems.ts`) | `blockLayout.destroy.test.ts`, `xmux.layoutPersistence.test.ts`, `xmux.registry.test.tsx` | Split at root/nested/leaf, ratio clamp 10–90%, closing last tab collapses parent, closing all blocks re-seeds, sibling split fallback, deterministic ids, depth limits. Property-based invariants (`20_PROPERTY_BASED_TESTS`). | 01, 20 |
| xmux terminal registry (`components/terminal/TerminalRegistry.ts`) | `xmux.terminalRegistry.performance.test.ts`, `xmux.nativePtyBenchmark.test.ts` | Session key uniqueness per tab/workspace, spawn failure, exit code/signal message, WebGL addon failure fallback, output batching order/size, deferred fit when hidden, resize debounce, kill/dispose idempotency, listener disposal, hide/show does not kill session, 1,000 open/close leak check. | 01, 10, 26 |
| xmux layout persistence (`lib/xmux/layoutPersistence.ts`) | `xmux.layoutPersistence.test.ts` | Version migration/rejection, debounce (no write per resize frame), storage quota/corrupt fallback, per-workspace isolation, cleanup on workspace close, fuzz JSON snapshots. | 01, 19 |
| xmux workspace paths / selected element / API routes | `xmux.workspacePaths.test.ts`, `xmux.selectedElementSnippet.test.ts`, `xmux.terminal-boundaries.test.ts` | Invalid/missing roots, symlink/parity, payload size limits, command allow/deny matrix (sudo, unknown, injection, cwd escape), snippet escaping. | 01, 05, 12 |
| Browser panes (`components/browser/*`) | `xmux.browser-url-chrome.test.tsx`, `BrowserRegistry.*.test.ts`, `BrowserSlot.native-bounds.test.tsx`, `browser-bounds.test.ts` | Native bounds edge cases, zoom/clear-data errors, console payload caps, reload/navigation failure, select-element cancellation. | 01, 02, 38 |
| Tauri bridge + capabilities (`lib/bridge/index.ts`, `src-tauri/capabilities/default.json`) | `bridge.*.test.ts`, `capabilities.*.test.ts`, `bridgeEventListeners.test.ts` | Parity check: every `invoke()` has a typed wrapper + capability entry; safeUnlisten race cases; Rust-side unit tests via `cargo test`. | 01, 05, 14 |
| Storage / schema migrations (`lib/storage/migrate.ts`, schema) | `migrate.v2-to-v3` … `v9-to-v10`, `storage.migrate.test.ts` | v10→next fixtures, malformed configs, backup/restore, schema validation round-trips. | 01, 22 |
| Auth / Supabase / RLS | `auth.*.test.ts`, `supabase.*.test.ts` | Role routing edge cases, workspace membership invariants, contract parity with SQL. | 01, 05, 41 |
| Chat / agent / dispatch / workflows | `chat.*`, `dispatch.*`, `agentWorkflow*`, `projectWorkflow*` | Retry/timeout/cancel states, terminal tool boundaries, DAG cycle/validation, race conditions. | 01, 02 |
| Integrations / keys / discovery / i18n | `integrations.*`, `keys.*`, `discovery.*`, `aiSdks.*`, `lib/i18n/__tests__` | Provider fallback, env import parsing, catalog mirror, i18n completeness/locale parity. | 01, 02, 22 |
| Static/config policy tests | custom scripts in baseline | Add unit tests for validator scripts themselves (e.g., `verify-taxonomy.mjs`, table-sheet audit rules). | 14, 15 |

### 2.2 Unit test infrastructure changes (Phase 1)

- Add `npm run lint` (ESLint 9 flat config using installed `eslint-config-next`) and make it part of `verify:baseline`.
- Add `@vitest/coverage-v8` + `npm run test:coverage`; publish coverage in CI. Start reporting-only, then gate: overall lines ≥ 60%, xmux core modules (`components/terminal`, `lib/xmux`) ≥ 80% branch/lines. Fix thresholds after a measured baseline.
- Add `cargo test --manifest-path src-tauri/Cargo.toml` to `verify-baseline.sh` (or a dedicated CI job first, then baseline) so the 49 Rust tests actually run.
- Add optional `tests/**/*.test.{ts,tsx}` to `vitest.config.ts` include only when integration/perf tests are placed under `tests/<category>/`; unit tests still go near code.
- Add fuzz/property tooling (`fast-check` or equivalent) in Phase 2 for layout and persistence invariants.
- Keep test data synthetic; never write secrets or customer data into fixtures/reports.

## 3. Integration test plan

| Integration seam | Existing | Plan | Category |
|---|---|---|---|
| Next dev API routes (`app/api/xmux/*`, `app/api/keys/*`, chat, editor, GitHub sync) | Route handler Vitest tests (`xmux.terminal-boundaries`, `chat.route`, `editor.list-files-route`, `keys.validateRoute`, `githubSyncRoute`) | Add table-driven boundary matrices per route; assert error bodies and no secret echo; cover auth/role gates. | 03, 05 |
| Supabase RLS + migrations | 10 SQL tests + `scripts/test-supabase-rls.mjs` (opt-in) | Add CI job with ephemeral `postgres:17-alpine` (or GitHub `services: postgres`), run `PM_SUPABASE_RLS_INTEGRATION=1 npm run test:supabase-rls -- --docker` on PR/main; verify RLS seed isolation. | 03, 41 |
| Tauri bridge / Rust commands | Rust unit tests not run; Vitest bridge tests mock invoke | Run `cargo test`; add integration test that enumerates bridge wrappers ↔ capabilities ↔ Rust commands; test `xmux_webview.rs` helper behavior and safe unlisten. | 01, 03, 05 |
| xmux terminal stack | jsdom + mocked `tauri-pty`; `xmux.nativePtyBenchmark` | Integration test with real PTY where CI allows (macOS/Linux Tauri dev) or Rust-side PTY integration; assert spawn → data → resize → exit → kill cleanup; verify browser panic on missing PTY surfaces actionable UI. | 03, 04, 21 |
| xmux browser panes | RTL tests + mocked native bridge | Integration test for BrowserRegistry + native bounds sync + console capture + select element to chat. | 03, 08, 38 |
| Config / migrations | `migrate.*`, `keys.envParser` | Add fixture-based config matrix (schema v6→v10, `.project-manager/config.json` variants) and Supabase env sync checks; verify build-time `check-release-secrets`. | 22, 05 |
| Eval / benchmark harness | `eval/` scripts + sample data | Add end-to-end eval round-trip test (dataset → run rows → scoring → report) in Vitest or node test; commit expected report hash. | 11 |
| Tauri E2E smoke/functional | 1 smoke script | Expand per §3.1. | 04, 21 |

### 3.1 Tauri pilot E2E suite expansion

Keep `e2e/tauri-pilot/` as the runner directory (scripts discovered by `scripts/run-tauri-pilot-e2e.mjs`; reports under ignored `.project-manager/e2e-reports/tauri-pilot`). Add:

- `smoke.xmux.sh`: launch app, navigate `/xmux`, assert workspace sidebar + tab strip + terminal/browser surfaces via `tauri-pilot snapshot`.
- `functional.xmux-terminal.sh`: create terminal tab, run `printf xmux-ok\n`, assert output; non-zero exit message; close/reopen.
- `functional.xmux-layout.sh`: split right/down, assert sibling blocks, drag divider ratio, close tab collapses block, close all re-seeds, window resize refits.
- `functional.xmux-workspace.sh`: switch workspaces, isolated layouts, bell/notification toggle, restart app and verify persisted layout restore (once persistence contract is confirmed; fix doc drift).
- `functional.xmux-browser.sh`: default homepage, URL bar, reload/zoom, folder tab, select element to assistant.
- `regression.xmux.sh`: rapid split/close, 20+ splits, 10 terminal tabs, corrupt localStorage snapshot, kill PTY, assert zero uncaught errors and clean teardown.

Run smoke on PR/main; functional + regression on macOS PR when stable (or main/nightly first), then all on release tags. Linux/Windows E2E only if Tauri packaging and runner support are added.

### 3.2 Other E2E / acceptance

- Keep manual smoke requirements in `docs/engineering/verification-runbook.md` §6.3 and `npm run verify:dev-issues -- --routes <route>`; do not replace manual Tauri smoke with jsdom tests.
- Convert historical manual scenarios (e.g., `docs/project-process/2026-05-28-xmux-select-element-verification.md`) into tauri-pilot scripts where stable.
- Require an approved acceptance checklist per user-facing feature (category `06_ACCEPTANCE_TESTS`) before marking 100%.

## 4. CI/CD plan

### 4.1 42-category registry checks

Implement the validator (already added: `tests/verify-taxonomy.mjs`) as a required, fast check:

```bash
node tests/verify-taxonomy.mjs \
  --company-registry /path/to/company-governance/registries/test_categories.json
```

It checks and fails non-zero on any of:
1. `tests/TEST_CATEGORIES.json` is an array of exactly 42 unique sequential categories `01_...` to `42_...`, first `01_UNIT_TESTS`, last `42_ONCALL_EXPERIENCE`.
2. Deep equality (`JSON.stringify` element-by-element) with the company registry when `--company-registry` is provided.
3. Exactly 42 directories under `tests/`, no missing folder, no extra folder (so `43`–`48` can never appear).
4. Every folder has `CATEGORY` whose trimmed content equals the folder name.
5. Every category is listed in `tests/TEST_REGISTRY.md`.

Pipeline wiring:
- **Pinned company snapshot:** `tests/TEST_CATEGORIES.json` is committed byte-identical to the company registry (SHA-256 `b722d2722898d2599df2d333c7332d73dfe52418624f4badb86203ed53d76265`). CI on GitHub cannot see the company workspace; add a step that verifies the committed snapshot's SHA-256 against the pinned value, and run the full `--company-registry` deep-equal in local pre-push and any company-workspace CI. When the company registry changes, update both files together and record the new SHA in `tests/TEST_REGISTRY.md` and `tests/README.md`.
- **Local:** add `node tests/verify-taxonomy.mjs` to `.githooks/pre-push` before `verify:quick` (fast, no network). Optionally add to `pre-commit` when `tests/` is staged.
- **Baseline:** add `node tests/verify-taxonomy.mjs` near the top of `scripts/verify-baseline.sh` so `verify:baseline` itself guards the taxonomy.
- **PR/main/release:** required step in the `verify` job and in the release workflow (see matrix below).

### 4.2 Local pre-push hook plan

Target `.githooks/pre-push`:

1. If `PM_SKIP_PRE_PUSH_VERIFY=1`, log clearly and exit 0 (keep existing escape hatch; require justification in PR).
2. Always run `node tests/verify-taxonomy.mjs` (fast).
3. If `PM_PRE_PUSH_BASELINE=1`, run `npm run verify:baseline` (which includes the taxonomy check once wired).
4. Otherwise run `npm run verify:quick`. Note: `verify:quick` classifies docs-only changes separately; taxonomy edits should be treated as docs/config so `docs:check` + taxonomy check run, not skipped. Update `scripts/verify-quick.sh` to include `tests/*.md`, `tests/*.json`, `tests/verify-taxonomy.mjs`, and `tests/*/CATEGORY` in the docs/config change class and run the taxonomy check.

Pre-commit stays fast static-export + table-sheet audit; do not add the full test suite there.

### 4.3 Current `verify:baseline` workflow coverage and target matrix

| Check | Local pre-commit | Local pre-push | PR to `main` | Push to `main` | Release tag / manual release |
|---|---|---|---|---|---|
| Taxonomy validation (42 folders/markers/JSON) | On `tests/` change (optional) | Yes (always) | Yes (required) | Yes | Yes |
| Typecheck | — | `verify:quick` if TS/package/Rust changed | Yes | Yes | Yes |
| Static hygiene: agents, docs, docs:site, table-sheets, static-export, native-dialogs, ui-i18n | `verify:static-export` + `table:sheet:audit` (staged TS/TSX) | `verify:quick` subset | Yes (full baseline) | Yes (full baseline) | Yes |
| ESLint (`npm run lint`) — Phase 1 | — | `verify:quick` subset | Yes | Yes | Yes |
| Unit/component/route Vitest (`npm test`, now 255 files) | — | Yes if TS/test/package changed | Yes | Yes | Yes |
| Coverage (Phase 1 reporting, Phase 2 gate) | — | optional | Report artifact; gate after baseline | Same | Gate + artifact |
| Rust `cargo test` (Phase 1) | — | If Rust changed (optional) | Yes | Yes | Yes |
| `cargo check` | — | If Rust changed, local cargo | Yes | Yes | Yes |
| Supabase RLS integration (Phase 1) | — | optional with Docker | Yes (ephemeral Postgres service) | Yes | Yes |
| Tauri pilot smoke (`e2e:pilot:smoke`, macOS) | — | no | Yes (current macOS job) | Yes | Yes |
| xmux Tauri E2E functional/regression (Phase 2) | — | no | Smoke yes; functional/regression once stable | Yes | Yes (full) |
| xmux perf static/sample guardrails | — | no | Yes (fast) | Yes | Yes |
| xmux live perf matrix + soak (Phase 2/4) | — | no | Optional nightly/main | Nightly/main | Required release evidence |
| Build (`npm run build` / static export) | — | `verify:quick` doesn't run build; `baseline` does | Yes | Yes | Yes |
| `tauri:build` + `check-release-secrets.mjs` (macOS) | — | no | no | no | Yes (tag `v*` / manual approval) |
| Eval round-trip / benchmark (Phase 3) | — | no | Optional fast schema check | Yes | Benchmark report artifact |
| Docs site deploy (`deploy-docs.yml`) | — | no | no | On `docs/guides/**`, `docs-site/**` | — |

PR vs main vs release summary:
- **PR:** fast feedback + full correctness gate: taxonomy, lint, typecheck, static/hygiene, Vitest, coverage report, `cargo test`, Supabase RLS (Phase 1), macOS Tauri pilot smoke, xmux perf guardrails. Required checks; `cancel-in-progress: true`.
- **Main:** same full merged-state gate as PR plus post-merge coverage/artifact retention; nightly schedule (Phase 2+) runs xmux live perf matrix, soak/chaos, and (if approved) cross-OS matrix. Docs deploy unchanged. Guarantee merged state matches PR claims.
- **Release (tag `v*` or manual workflow_dispatch with approval):** full baseline + lint + `cargo test` + coverage thresholds + Supabase RLS + macOS Tauri E2E smoke/functional/regression + xmux live perf matrix with thresholds + `npm run tauri:build` (runs `check-release-secrets.mjs`) + artifact upload (checksums, E2E/perf reports). No automatic publish to users without explicit approval; release notes link the evidence (commands, dates, results) from `tests/TEST_REGISTRY.md`. Post-release monitoring/exception tracking only if Jason approves telemetry (Phase 4).

### 4.4 Workflow edits required (implementation phase)

1. Add the taxonomy check step to `verify-baseline.yml` (`verify` job, before/inside baseline) and to `scripts/verify-baseline.sh`; add to `.githooks/pre-push`; update `scripts/verify-quick.sh` change classification.
2. Add a pinned-SHA check for `tests/TEST_CATEGORIES.json`; keep full company-registry deep-equal for local/company CI.
3. Phase 1: add `npm run lint`, coverage artifact, `cargo test`, and Supabase RLS job (ubuntu with Postgres service or Docker).
4. Phase 2: add xmux E2E job(s) on `macos-latest` (or self-hosted macOS runner if minute cost is too high); upload reports/artifacts.
5. Phase 3: add release workflow (`on: push: tags: ['v*']` + `workflow_dispatch`) with macOS `tauri:build` and gated xmux perf matrix.
6. Phase 4: scheduled nightly workflow for soak/chaos/perf; optional release monitoring.
7. Keep branch protection on `main` requiring `verify` and `e2e-tauri-pilot-smoke` plus new required jobs.

## 5. Phases and exit criteria

| Phase | Scope | Exit criteria |
|---|---|---|
| **Phase 0 — Taxonomy (this pass)** | 42 folders/markers, `TEST_CATEGORIES.json`, README, registry, plans, `verify-taxonomy.mjs`; record `npm test` result. | Validator passes against company registry; registry lists all 42 accurately; no existing tests moved; dirty `package-lock.json` left untouched. |
| **Phase 1 — Gate hardening (0–2 weeks)** | Wire taxonomy check into baseline/pre-push/CI; add `npm run lint`; add coverage reporting; run `cargo test`; add Supabase RLS CI job; fix xmux doc drift. | `verify:baseline` runs taxonomy + lint + tests + `cargo test` + build; PR/main CI green with new gates; baseline metrics recorded. |
| **Phase 2 — xmux depth (2–6 weeks)** | Unit/integration/E2E expansion; soak/leak metrics; perf thresholds; functional xmux tauri-pilot scripts; property/fuzz suites. | See `tests/XMUX_STABILITY_PLAN.md` Phase X1–X2 exit criteria; xmux core unit coverage ≥ 80%, all target metrics measured and gated. |
| **Phase 3 — cmux comparison (6–10 weeks)** | Benchmark xmux and cmux on identical reference hardware/workload; close prioritized feature gaps; evaluate ADR-013 Phase 2 (libghostty/GhosttyKit). | Published comparison report with 3+ runs per metric; only claim "surpasses cmux" if agreed metrics meet targets and beat cmux, otherwise report honest gap. |
| **Phase 4 — continuous operation** | Nightly soak/chaos/perf, release gating, optional telemetry/exception tracking/SLO/on-call. | Release workflow enforces evidence; nightly reports trended; Jason-approved telemetry/privacy policy; runbook for failures. |

## 6. Decisions needed from Jason

1. Definition of "xmux surpasses cmux": which metrics (input latency, resize FPS, memory, crash-free sessions, session restore, notifications, keyboard, CLI automation) and reference hardware.
2. Approve adding longer gates to `verify:baseline` (lint, coverage, `cargo test`) given wall-clock cost.
3. Approve Supabase RLS CI job (ephemeral Postgres; requires Docker/service on `ubuntu-latest`).
4. Whether `hermes-agent/` tests are in scope for the 42-category registry or explicitly out of scope (vendored optional sidecar).
5. Telemetry/privacy stance for release monitoring, exception tracking, and RUM categories (`30`, `31`, `40`).
6. Priority of ADR-013 Phase 2 (libghostty/GhosttyKit native renderer) versus other xmux stability work.
7. Budget/tolerance for macOS CI minutes for xmux Tauri E2E and perf runs.

## 中文摘要

- 本計畫覆蓋整個 Project Manager 應用（Next.js 靜態匯出、React、Tauri/Rust、Supabase RLS、eval 工具）並包含 xmux 工作區，內容分為單元測試、整合測試與 CI/CD 三部分，並與 `tests/TEST_REGISTRY.md` 的 42 類對照。
- 現況：`npm test`（Vitest，255 個檔案、1603 通過、1 略過）已納入 `verify:baseline`；`verify-baseline.yml` 有 ubuntu 的 `verify` 工作與 macOS 的 Tauri Pilot 冒煙工作；本機有 pre-commit 與 pre-push hook。尚未接入的包括：42 類分類檢查（本次已新增驗證腳本）、`cargo test`（49 個 Rust 測試標註目前未執行）、ESLint、覆蓋率、Supabase RLS CI，以及 xmux 的 Tauri E2E 與即時效能門檻。
- 目標：先在第一階段把分類驗證、lint、覆蓋率、Rust 測試與 RLS 接入基線與 CI；第二階段補齊 xmux 單元、整合、E2E、浸泡與洩漏測試並設定可量測門檻；第三階段在相同硬體與工作量下與 cmux 對比，只有在指標達標且確實優於 cmux 時才宣稱超越；第四階段才處理 nightly、release 監控與 SLO（需 Jason 決定隱私與遙測政策）。
