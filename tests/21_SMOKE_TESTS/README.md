# 21_SMOKE_TESTS

- Company category: `21_SMOKE_TESTS`
- 狀態摘要：適用（已實作，僅 macOS Tauri CI）
- Applicability: Applicable (implemented; macOS Tauri CI job)
- Runner: `npm run e2e:pilot:smoke` (`e2e/tauri-pilot/smoke.project-dashboard.sh`); `npm run build` inside `verify:baseline`
- Last result: Not run in this pass — not a pass (CI runs the macOS job on PR/main)
- Exclusion reason: —
- Evidence: `e2e/tauri-pilot/smoke.project-dashboard.sh` runs `tauri-pilot ping`, `tauri-pilot windows`, `tauri-pilot snapshot -i`. `.github/workflows/verify-baseline.yml` job `e2e-tauri-pilot-smoke` (macos-latest, tauri-pilot-cli 0.7.1, uploads `.project-manager/e2e-reports/tauri-pilot`).
- Notes: Only 1 smoke script and it does not open `/xmux`. Add `smoke.xmux.sh` in Phase 2. The product `e2eCategories.ts` (8 dashboard labels) is unrelated to the company 42 categories.

See `tests/TEST_REGISTRY.md` and `tests/TEST_PLAN.md` for runner and CI details.
