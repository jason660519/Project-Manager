# Project Manager test suite

This directory is the company 42-category test taxonomy for Project Manager. It implements `GOV-003` (company `AGENTS.md`): every owned repository keeps its 42 protected test categories under `tests/`, records applicability, evidence, runner, result and exclusion reason per category, and keeps unit tests near the code.

## Source of truth

- **42 categories, not 48.** The company registry is `company-governance/registries/test_categories.json` in the company workspace; the names run from `01_UNIT_TESTS` to `42_ONCALL_EXPERIENCE`. Categories `43`–`48` are intentionally absent and must not be added.
- `tests/TEST_CATEGORIES.json` is a byte-identical copy of the company registry (SHA-256 `b722d2722898d2599df2d333c7332d73dfe52418624f4badb86203ed53d76265` as of 2027-01-02).
- Do **not** rename category folders or `CATEGORY` markers. Every category folder has one `CATEGORY` file whose content is exactly the category name.
- Reference layout: `aiyo-web-app/tests/` (42 folders + `CATEGORY` markers + `TEST_CATEGORIES.json` + `README.md` + `TEST_REGISTRY.md`).

## What is in `tests/`

| Path | Purpose |
|---|---|
| `TEST_CATEGORIES.json` | Exact 42-category list mirrored from the company registry. |
| `TEST_REGISTRY.md` | Per-category applicability, runner, last result, exclusion reason and evidence. Empty categories are never passes; unrun categories are never reported as passed. |
| `TEST_PLAN.md` | Unit, integration and CI/CD plan for the whole Project Manager app, including xmux. |
| `XMUX_STABILITY_PLAN.md` | xmux-specific gap statement, test coverage, measurable stability metrics/targets and phases. xmux does **not** yet surpass cmux; this plan does not claim that it does. |
| `verify-taxonomy.mjs` | Read-only validator: 42 folders, markers, registry deep-equality and `TEST_REGISTRY.md` coverage. |
| `01_UNIT_TESTS/` … `42_ONCALL_EXPERIENCE/` | Category folders; each has `CATEGORY` and a `README.md` status card with status/evidence pointer. |

This pass did **not** move existing tests and did **not** add test files under `tests/<category>/`. Per GOV-003, unit tests stay near the code; the category folders are the taxonomy and status index.

## Existing Project Manager test locations

| Location | What is there (2027-01-02 discovery) | Runner / include | In `npm run verify:baseline`? |
|---|---|---|---|
| `__tests__/` | 226 `*.test.ts`/`*.test.tsx` files (225 top-level + `runs/RunsView.test.tsx`), including 12 `xmux.*` files; plus `setup.ts` and `stubs/tauri-pty.ts`. | `npm test` — Vitest include `__tests__/**/*.test.{ts,tsx}` | Yes (`npm test`) |
| `lib/i18n/__tests__/` | 2 test files: `completeness.test.ts`, `context.test.tsx`. | `npm test` — Vitest include `lib/**/__tests__/**/*.test.{ts,tsx}` | Yes (`npm test`) |
| `.project-manager/features/<ID>/tests/` | 27 test files across 24 feature test folders (F56–F79). | `npm test` — Vitest include `.project-manager/features/**/tests/**/*.test.{ts,tsx}` | Yes (`npm test`) |
| `e2e/tauri-pilot/` | 1 shell script: `smoke.project-dashboard.sh` (`tauri-pilot ping`, `windows`, `snapshot -i`). | `npm run e2e:pilot:smoke` / `e2e:pilot` | No — separate macOS CI job `e2e-tauri-pilot-smoke` in `.github/workflows/verify-baseline.yml` |
| `eval/` | 44 files: LLM/VLM arena runners, adapters, scoring, datasets, routing policy, prompts, sample reports. No `*.test.*` files. | `npm run eval:*` | No |
| `infra/supabase/tests/` | 13 files: 10 `*.test.sql` tests + `helpers/` (2) + `fixtures/` (1). | `npm run test:supabase-rls` (opt-in via `PM_SUPABASE_RLS_INTEGRATION=1`; needs `psql` or Docker) | No — script prints instructions and exits 0 without running SQL |
| `src-tauri/src/` | 49 `#[test]`/`#[tokio::test]` attribute occurrences. | `cargo test --manifest-path src-tauri/Cargo.toml` | No — baseline runs `cargo check` only (gap) |
| `hermes-agent/` | Vendored optional sidecar agent runtime with 1,512 test-like files (`*.test.*`, `*_test.py`, `test_*.py`) and its own Python/Node configs. | Its own `pyproject.toml` / `package.json` suites | No — not part of the Project Manager verify gate |

Vitest include paths are exactly (from `vitest.config.ts`):

```ts
'__tests__/**/*.test.{ts,tsx}',
'lib/**/__tests__/**/*.test.{ts,tsx}',
'.project-manager/features/**/tests/**/*.test.{ts,tsx}',
```

`tests/` is **not** in the Vitest include list yet. Add it only when new tests are intentionally placed under `tests/<category>/`; do not move the existing near-code tests to satisfy this taxonomy.

## Recorded run in this taxonomy pass (2027-01-02)

Ran:

```bash
npm test                                                    # EXIT 0: 255 files passed; 1603 passed | 1 skipped; 20.11s
node tests/verify-taxonomy.mjs --company-registry <path>    # see TEST_REGISTRY.md / report
node scripts/xmux-perf-static.mjs --json                    # EXIT 0: static guardrail report only
```

Not run in this pass (not claimed as passing): `npm run verify:baseline`, `npm run typecheck`, `npm run build`, `cargo check`, `cargo test`, `npm run test:supabase-rls` (live Postgres), `npm run e2e:pilot:smoke`, `npm run xmux:perf*` live runs, `npm run eval:*`, `npm run verify:dev-issues`, manual browser/Tauri smoke.

## Maintainer rules

1. Keep the 42 categories and `CATEGORY` markers unchanged; never add 43–48.
2. Record applicability, runner, last result and exclusion reason for every category in `tests/TEST_REGISTRY.md`; update the category `README.md` card when status changes.
3. Never report an empty category, an unrun suite, or a skipped-only run as passed. State the exact command, date and result.
4. Use synthetic data only. No secrets, tokens, API keys, or customer data in tests or reports.
5. Reference the source revision and command used in evidence. Do not hand-edit generated reports into tests.
6. GOV-003 keeps unit tests near the code. Integration, end-to-end, performance and soak tests may live under the matching `tests/<category>/` folder when they are not module-local.
7. `app/project-progress-dashboard/_lib/e2eCategories.ts` defines 8 product dashboard labels (`in_project`, `acceptance`, …). That is unrelated to the company 42 test categories and must not be conflated with `tests/TEST_CATEGORIES.json`.
8. Run `node tests/verify-taxonomy.mjs --company-registry <path>` after any taxonomy edit. The CI/CD wiring plan is in `tests/TEST_PLAN.md`.

## 中文摘要

- 本目錄是 Project Manager 的公司 42 類測試分類法，依 `GOV-003` 建立；正本為公司倉的 `company-governance/registries/test_categories.json`（`01_UNIT_TESTS` 至 `42_ONCALL_EXPERIENCE`，共 42 類，不含 43–48）。`tests/TEST_CATEGORIES.json` 與正本逐位元組相同。
- 每個分類資料夾都有 `CATEGORY` 標記與 `README.md` 狀態卡；`tests/TEST_REGISTRY.md` 記錄每一類的適用性、執行器、最近結果與排除原因。空的分類、未執行的套件、只有略過的結果都不算通過。
- 既有的 Project Manager 測試仍留在原位（`__tests__/` 226 個測試檔案，其中 12 個與 xmux 有關；`lib/i18n/__tests__/` 2 個；功能測試 27 個；另有 `e2e/tauri-pilot/`、`eval/`、`infra/supabase/tests/`、`src-tauri` 的 49 個測試標註）。依 `GOV-003`，單元測試保留在程式碼旁，本次沒有搬移任何測試。
- 本次僅執行 `npm test`（255 個檔案、1603 通過、1 略過、exit 0）、唯讀探索指令、`xmux-perf-static.mjs --json` 與分類驗證腳本；`verify:baseline`、`cargo test`、Supabase RLS 實測、Tauri E2E 與 xmux 即時效能測試均未執行。
- 計畫文件：`tests/TEST_PLAN.md`（全應用含 xmux 的單元、整合與 CI/CD 計畫）與 `tests/XMUX_STABILITY_PLAN.md`（xmux 穩定性差距、覆蓋、指標與階段；目前不宣稱超越 cmux）。
